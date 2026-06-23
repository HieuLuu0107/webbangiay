const express = require("express");

const router = express.Router();
const OpenAI = require("openai");

const client = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",

  apiKey: process.env.OPENROUTER_API_KEY,
});
const Product = require("../models/Product");

// console.log(process.env.GEMINI_API_KEY);

router.post("/", async (req, res) => {
  try {
    const { message, messages } = req.body;

    const products = await Product.find().limit(20);

    const productText = products
      .map(
        (p) =>
          `
Tên: ${p.name}
Danh mục: ${p.category}
Giá: ${p.price}
`,
      )
      .join("\n");

    const history = messages
      .map(
        (m) =>
          `
${m.sender === "user" ? "Khách" : "AI"}:
${m.text}
`,
      )
      .join("\n");
    const lowerMessage = message.toLowerCase();

    let recommendProducts = products;

    /* FILTER */

    if (lowerMessage.includes("nam")) {
      recommendProducts = recommendProducts.filter((p) =>
        p.category.toLowerCase().includes("nam"),
      );
    }

    if (lowerMessage.includes("nữ")) {
      recommendProducts = recommendProducts.filter((p) =>
        p.category.toLowerCase().includes("nữ"),
      );
    }

    /* CHỈ HIỆN KHI MUỐN XEM */

    const shouldSuggest =
      lowerMessage.includes("gợi ý") ||
      lowerMessage.includes("xem mẫu") ||
      lowerMessage.includes("xem giày") ||
      lowerMessage.includes("có mẫu nào") ||
      lowerMessage.includes("gửi link");

    let finalProducts = [];

    if (shouldSuggest) {
      finalProducts = recommendProducts.slice(0, 2).map((p) => ({
        _id: p._id,
        name: p.name,
        image: p.image,
      }));
    }

    const prompt = `

Bạn là AI bán giày.

Nhiệm vụ:

- Tư vấn giày phù hợp
- Tư vấn size
- Gợi ý sản phẩm
- Trả lời ngắn gọn
- Thân thiện như nhân viên thật
- Ưu tiên giới thiệu sản phẩm có trong database
- Trả lời bằng tiếng Việt tự nhiên
- Có thể dùng emoji nhẹ 😄 ở cuối câu trả lời

Thông tin sản phẩm:

${productText}

Lịch sử trò chuyện:

${history}

Tin nhắn mới nhất:
${message}

Nếu khách hỏi:
- giày nam → ưu tiên sản phẩm nam
- giày nữ → ưu tiên sản phẩm nữ
- giá rẻ → ưu tiên giá thấp

Không được trả lời lan man.

`;

    const completion = await client.chat.completions.create({
      model: "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free",

      messages: [
        {
          role: "system",

          content: `
Bạn là AI bán giày Nike.
Trả lời thân thiện,
ngắn gọn,
tự nhiên.
`,
        },

        {
          role: "user",

          content: prompt,
        },
      ],
    });

    const response = completion.choices[0].message.content;

    res.json({
      reply: response,

      products: finalProducts,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
});

module.exports = router;

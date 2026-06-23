const axios = require("axios");
const crypto = require("crypto");
const createMomoPayment = async (req, res) => {
  try {
    const amount = req.body.amount;

    const partnerCode = "MOMO";
    const accessKey = "F8BBA842ECF85";
    const secretKey = "K951B6PE1waDMi640xX08PD3vg6EkVlz";

    const orderId = partnerCode + Date.now();
    const requestId = orderId;

    const orderInfo = "Thanh toán đơn hàng";

    const redirectUrl = "http://localhost:5173/payment-success";

    const ipnUrl = "http://localhost:5000/api/momo/callback";

    const extraData = "";

    const requestType = "payWithMethod";

    const rawSignature =
      `accessKey=${accessKey}` +
      `&amount=${amount}` +
      `&extraData=${extraData}` +
      `&ipnUrl=${ipnUrl}` +
      `&orderId=${orderId}` +
      `&orderInfo=${orderInfo}` +
      `&partnerCode=${partnerCode}` +
      `&redirectUrl=${redirectUrl}` +
      `&requestId=${requestId}` +
      `&requestType=${requestType}`;

    const signature = crypto
      .createHmac("sha256", secretKey)
      .update(rawSignature)
      .digest("hex");

    const requestBody = {
      partnerCode,
      requestId,
      amount,
      orderId,
      orderInfo,
      redirectUrl,
      ipnUrl,
      requestType,
      extraData,
      lang: "vi",
      signature,
    };

    const result = await axios.post(
      "https://test-payment.momo.vn/v2/gateway/api/create",
      requestBody,
    );

    res.json(result.data);
  } catch (error) {
    console.log(error);
    res.status(500).json(error);
  }
};
const momoCallback = async (req, res) => {
  console.log("MOMO CALLBACK");

  console.log(req.body);

  res.status(200).json({
    message: "ok",
  });
};
module.exports = {
  createMomoPayment,
  momoCallback,
};

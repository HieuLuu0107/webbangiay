import { useState } from "react";
import axios from "axios";
import "../css/ChatBot.css";
import { useLocation } from "react-router-dom";

function ChatBot() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [typing, setTyping] = useState(false);

  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Xin chào 👋 Tôi có thể giúp gì cho bạn?",
    },
  ]);
  const location = useLocation();
  if (location.pathname.startsWith("/admin")) {
    return null;
  }
  const sendMessage = async () => {
    if (!message.trim()) return;

    const userMessage = {
      sender: "user",
      text: message,
    };

    setMessages((prev) => [...prev, userMessage]);

    try {
      setTyping(true);
      const res = await axios.post("http://localhost:5000/api/chat", {
        message,
        messages,
      });

      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: res.data.reply,
          products: res.data.products,
        },
      ]);
      setTyping(false);
    } catch (error) {
      console.log(error);
      setTyping(false);
    }

    setMessage("");
  };
  return (
    <>
      <button className="chat-toggle" onClick={() => setOpen(!open)}>
        💬
      </button>

      {open && (
        <div className="chat-box">
          <div className="chat-header">Nike AI Assistant</div>

          <div className="chat-messages">
            {messages.map((msg, index) => (
              <div key={index} className={`message ${msg.sender}`}>
                <p>{msg.text}</p>

                {msg.products &&
                  msg.products.map((product) => (
                    <div key={product._id} className="chat-product">
                      <img
                        src={`http://localhost:5000${product.image}`}
                        alt={product.name}
                      />

                      <div className="chat-product-info">
                        <p>{product.name}</p>

                        <a href={`/product/${product._id}`}>Xem chi tiết</a>
                      </div>
                    </div>
                  ))}
              </div>
            ))}

            {typing && (
              <div className="message bot">
                <div className="typing-box">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            )}
          </div>

          <div className="chat-input">
            <input
              type="text"
              placeholder="Nhập tin nhắn..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  sendMessage();
                }
              }}
            />

            <button onClick={sendMessage}>Gửi</button>
          </div>
        </div>
      )}
    </>
  );
}

export default ChatBot;

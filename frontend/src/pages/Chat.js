import { useState, useRef, useEffect } from "react";
import API from "../services/api";

export default function Chat() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([
    { type: "ai", text: "Hi 👋 Ask me anything about fitness!" }
  ]);
  const [loading, setLoading] = useState(false);

  const user = JSON.parse(localStorage.getItem("user"));
  const endRef = useRef(null);

  // Auto scroll
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat]);

  const sendMessage = async () => {
    if (!message.trim()) return;

    const newChat = [...chat, { type: "user", text: message }];
    setChat(newChat);
    setLoading(true);

    try {
      const res = await API.post("/chat", {
        message: `
Goal: ${user?.goal}
Weight: ${user?.weight}
Height: ${user?.height}

Question: ${message}
        `,
        user
      });

      setChat([
        ...newChat,
        { type: "ai", text: res.data.reply }
      ]);

      setMessage("");
    } catch (err) {
      setChat([
        ...newChat,
        { type: "ai", text: "Something went wrong." }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e) => {
    if (e.key === "Enter") sendMessage();
  };

  return (
    <div className="container">
      <div className="card chat-page">

        <h2>AI Fitness Coach 🤖</h2>

        <div className="chat-area">
          {chat.map((c, i) => (
            <div
              key={i}
              className={`msg ${c.type === "user" ? "user" : "bot"}`}
            >
              {c.text}
            </div>
          ))}

          {loading && <div className="msg bot">Typing...</div>}

          <div ref={endRef}></div>
        </div>

        <div className="chat-input-box">
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKey}
            placeholder="Ask about diet, workout..."
          />

          <button className="btn" onClick={sendMessage}>
            Send
          </button>
        </div>

      </div>
    </div>
  );
}
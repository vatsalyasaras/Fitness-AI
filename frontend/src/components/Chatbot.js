// import { useState, useRef, useEffect } from "react";
// import API from "../services/api";

// export default function Chatbot() {
//   const [open, setOpen] = useState(false);
//   const [messages, setMessages] = useState([
//     { sender: "bot", text: "Hi 👋 I'm your AI Fitness Coach. Ask me anything!" }
//   ]);
//   const [input, setInput] = useState("");
//   const [loading, setLoading] = useState(false);

//   const messagesEndRef = useRef(null);
//   const user = JSON.parse(localStorage.getItem("user"));

//   useEffect(() => {
//     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [messages]);

//   const sendMessage = async () => {
//     if (!input.trim()) return;

//     const userMsg = { sender: "user", text: input };
//     const newMessages = [...messages, userMsg];

//     setMessages(newMessages);
//     setInput("");
//     setLoading(true);

//     try {
//       const res = await API.post("/chat", {
//         message: `
// User goal: ${user?.goal}
// Weight: ${user?.weight}
// Height: ${user?.height}

// Question: ${input}
//         `,
//         user
//       });

//       setMessages([
//         ...newMessages,
//         { sender: "bot", text: res.data.reply }
//       ]);

//     } catch (err) {
//       setMessages([
//         ...newMessages,
//         { sender: "bot", text: "Something went wrong. Try again." }
//       ]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleKey = (e) => {
//     if (e.key === "Enter") sendMessage();
//   };

//   return (
//     <div className="chatbot-container">

//       {/* Floating Button */}
//       <button className="btn chat-toggle" onClick={() => setOpen(!open)}>
//         💬
//       </button>

//       {/* Chat Window */}
//       {open && (
//         <div className="card chat-window">

//           <div className="chat-header">
//             <h4>AI Coach 🤖</h4>
//             <span className="close-btn" onClick={() => setOpen(false)}>✖</span>
//           </div>

//           <div className="chat-messages">
//             {messages.map((m, i) => (
//               <div key={i} className={`msg ${m.sender}`}>
//                 {m.text}
//               </div>
//             ))}

//             {loading && <div className="msg bot">Typing...</div>}

//             <div ref={messagesEndRef} />
//           </div>

//           <div className="chat-input-box">
//             <input
//               placeholder="Ask about diet, workout..."
//               value={input}
//               onChange={(e) => setInput(e.target.value)}
//               onKeyDown={handleKey}
//             />
//             <button className="btn" onClick={sendMessage}>
//               Send
//             </button>
//           </div>

//         </div>
//       )}
//     </div>
//   );
// }
import { useEffect, useState } from "react";
import socket from "../socket";

function PrivateChat() {
  const [receiverId, setReceiverId] = useState("");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<any[]>([]);

  const sendMessage = () => {
    socket.emit("private_message", {
      receiverId,
      message,
    });

    setMessage("");
  };

  useEffect(() => {
    socket.on("receive_private_message", (data) => {
      setMessages((prev) => [...prev, data]);
    });

    return () => {
      socket.off("receive_private_message");
    };
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Private Chat</h1>

      <input
        type="text"
        placeholder="Receiver Socket ID"
        value={receiverId}
        onChange={(e) => setReceiverId(e.target.value)}
      />

      <br />
      <br />

      <input
        type="text"
        placeholder="Enter Message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <button onClick={sendMessage}>Send</button>

      <div>
        {messages.map((msg, index) => (
          <p key={index}>
            <b>{msg.senderId}</b>: {msg.message}
          </p>
        ))}
      </div>
    </div>
  );
}

export default PrivateChat;
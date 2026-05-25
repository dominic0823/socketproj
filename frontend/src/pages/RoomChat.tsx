import { useEffect, useState } from "react";
import socket from "../socket";

function RoomChat() {
  const [room, setRoom] = useState("");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<any[]>([]);

  const joinRoom = () => {
    socket.emit("join_room", room);
  };

  const sendRoomMessage = () => {
    socket.emit("room_message", {
      room,
      message,
    });

    setMessage("");
  };

  useEffect(() => {
    socket.on("receive_room_message", (data) => {
      setMessages((prev) => [...prev, data]);
    });

    socket.on("room_notification", (msg) => {
      setMessages((prev) => [
        ...prev,
        { senderId: "SYSTEM", message: msg },
      ]);
    });

    return () => {
      socket.off("receive_room_message");
      socket.off("room_notification");
    };
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Room Chat</h1>

      <input
        type="text"
        placeholder="Room Name"
        value={room}
        onChange={(e) => setRoom(e.target.value)}
      />

      <button onClick={joinRoom}>Join Room</button>

      <br />
      <br />

      <input
        type="text"
        placeholder="Enter Message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <button onClick={sendRoomMessage}>Send</button>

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

export default RoomChat;
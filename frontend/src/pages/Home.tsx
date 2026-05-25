import { useEffect, useState } from "react";
import socket from "../socket";

function Home() {
  const [count, setCount] = useState(0);
  const [welcome, setWelcome] = useState("");

  useEffect(() => {
    socket.on("users_count", (data) => {
      setCount(data);
    });

    socket.on("welcome", (msg) => {
      setWelcome(msg);
    });

    return () => {
      socket.off("users_count");
      socket.off("welcome");
    };
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Home Page</h1>

      <h2>Connected Users: {count}</h2>

      <h3>Your Socket ID:</h3>
      <p>{socket.id}</p>

      <h3>Welcome Message:</h3>
      <p>{welcome}</p>
    </div>
  );
}

export default Home;
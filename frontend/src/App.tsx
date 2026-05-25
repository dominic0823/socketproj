import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import PrivateChat from "./pages/PrivateChat";
import RoomChat from "./pages/RoomChat";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/private" element={<PrivateChat />} />
        <Route path="/room" element={<RoomChat />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
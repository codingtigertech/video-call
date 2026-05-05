
import {  useRef } from "react";

const Chat = () => {
  const containerRef = useRef();

  const params = new URLSearchParams(window.location.search);
  const roomID = params.get("roomID") || "defaut-room";

  return (
    <>
      <div className="bg-bg min-h-screen flex justify-center items-center">
        <div ref={containerRef} className="text-white"></div>
      </div>
    </>
  );
};

export default Chat;

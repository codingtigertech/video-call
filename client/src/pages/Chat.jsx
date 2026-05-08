import { ZEGOCLOUD_APP_ID, ZEGOCLOUD_SERVER_SECRET } from "@/data";
import { ZegoUIKitPrebuilt } from "@zegocloud/zego-uikit-prebuilt";
import { useEffect, useRef } from "react";

const Chat = () => {
  const containerRef = useRef();

  const params = new URLSearchParams(window.location.search);
  const roomID = params.get("roomID") || "defaut-room";

  useEffect(() => {
    let zc;

    const startCall = () => {
      if (!roomID || !containerRef.current) return;

      const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
        ZEGOCLOUD_APP_ID,
        ZEGOCLOUD_SERVER_SECRET,
        roomID,
        "55",
        "Guest User",
      );

      zc = ZegoUIKitPrebuilt.create(kitToken);

      zc.joinRoom({
        container: containerRef.current,
        scenario: {
          mode: ZegoUIKitPrebuilt.LiveStreaming,
        },
      });
    };

    startCall();

    return () => {
      zc?.destroy();
      containerRef.current = null;
    };
  }, [roomID]);

  return (
    <div className="bg-bg min-h-screen flex justify-center items-center">
      <div ref={containerRef} className="text-white w-full h-screen"></div>
    </div>
  );
};

export default Chat;

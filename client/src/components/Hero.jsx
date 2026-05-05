import { FRONTEND_URL, randomID } from "@/data";
import { Copy, CopyCheck, RefreshCcw } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";

const Hero = () => {
  const [code, setCode] = useState(() => randomID());
  const [copiedURL, setCopiedURL] = useState(false);

  const copyURL = () => {
    const url = `${FRONTEND_URL}/chat?roomID=${code}`;
    window.navigator.clipboard.writeText(url);
    setCopiedURL(true);
    toast.success("URL Cpoied!");
  };

  const refreshCode = () => {
    setCode(randomID());
    setCopiedURL(false);
  };

  const handleStartStream = () =>{}

  return (
    <div className="space-y-7">
      <h2 className="text-5xl lg:text-8xl font-bold text-center">
        Join Live Rooms Instantly!
      </h2>

      <p className="text-center max-w-lg mx-auto lg:text-xl">
        Best quality User Interface for a SaaS website and a live video
        streaming and chat application.
      </p>

      <div className="flex items-center max-w-lg max-lg:flex-col mx-auto gap-7 lg:gap-5">
        <div className="flex items-center gap-5">
          <div
            className="px-6 py-3 rounded-md border border-border text-text-secondary lg:text-lg 
            flex justify-between items-center"
          >
            <input
              type="text"
              placeholder="Enter room ID"
              className="outline-none"
              value={code ? code : ""}
              readOnly
            />

            {copiedURL ? (
              <CopyCheck className="cursor-pointer text-green-600" />
            ) : (
              <Copy className="cursor-pointer" onClick={copyURL} />
            )}
          </div>

          <RefreshCcw
            className="w-6 h-6 cursor-pointer"
            onClick={refreshCode}
          />
        </div>

        <button className="btn" onClick={handleStartStream}>Start Streaming</button>
      </div>
    </div>
  );
};

export default Hero;

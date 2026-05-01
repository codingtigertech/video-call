import { Copy, RefreshCcw } from "lucide-react";

const Hero = () => {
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
              value={""}
              readOnly
            />

            <Copy className="cursor-pointer" />
          </div>

          <RefreshCcw className="w-6 h-6 cursor-pointer" />
        </div>

        <button className="btn">Start Streaming</button>
      </div>
    </div>
  );
};

export default Hero;

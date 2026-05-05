export const CLERK_PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;
export const FRONTEND_URL = import.meta.env.VITE_FRONTEND_URL;

import { Video, MessageCircle, Users } from "lucide-react";
import { FaLinkedin, FaInstagram, FaYoutube, FaTwitter } from "react-icons/fa";

export const ZEGOCLOUD_APP_ID = Number(import.meta.env.VITE_ZEGOCLOUD_APP_ID);
export const ZEGOCLOUD_SERVER_SECRET = import.meta.env
  .VITE_ZEGOCLOUD_SERVER_SECRET;

export const features = [
  {
    id: 1,
    icon: Video,
    title: "Live Streaming",
    description:
      "Stream high-quality video in real time with ultra-low latency. Perfect for hosting live sessions, webinars, or interactive broadcasts without interruptions.",
  },
  {
    id: 2,
    icon: MessageCircle,
    title: "Real Time Chat",
    description:
      "Engage instantly with participants through seamless real-time messaging. Send texts, reactions, and updates without delays during live sessions.",
  },
  {
    id: 3,
    icon: Users,
    title: "Multi User Rooms",
    description:
      "Create and manage rooms with multiple participants. Enable collaborative discussions, group streaming, and interactive experiences effortlessly.",
  },
];

export const social = [
  {
    id: 1,
    title: "LinkedIn",
    icon: FaLinkedin,
    link: "https://www.linkedin.com/in/codingtigertech/",
  },
  {
    id: 2,
    title: "Twitter (X)",
    icon: FaTwitter,
    link: "https://x.com/codingtigertech",
  },
  {
    id: 3,
    title: "Instagram",
    icon: FaInstagram,
    link: "https://www.instagram.com/codingtigertech/",
  },
  {
    id: 4,
    title: "YouTube",
    icon: FaYoutube,
    link: "https://www.youtube.com/@codingtigertech",
  },
];

export const randomID = () => {
  let chars = "abcdefghijklmnopqrstuvwxyz";

  function part() {
    let newStr = "";

    for (let i = 0; i < 3; i++) {
      newStr += chars[Math.floor(Math.random() * chars.length)];
    }
    return newStr;
  }

  return `${part()}-${part()}-${part()}`;
};

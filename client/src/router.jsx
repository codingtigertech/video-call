import { createBrowserRouter } from "react-router-dom";
import Home from "@/pages/Home";
import JoinRoom from "@/pages/JoinRoom";
import Chat from "@/pages/Chat";
import Error from "@/pages/Error";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/join-room",
    element: <JoinRoom />,
  },
  {
    path: "/chat",
    element: <Chat />,
  },
  {
    path: "*",
    element: <Error />,
  },
]);

export default router;

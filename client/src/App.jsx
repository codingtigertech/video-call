import { ClerkProvider } from "@clerk/react";
import { CLERK_PUBLISHABLE_KEY } from "@/data";
import { RouterProvider } from "react-router-dom";
import router from "@/router";
import { Toaster } from "react-hot-toast";

function App() {
  return (
    <ClerkProvider publishableKey={CLERK_PUBLISHABLE_KEY}>
      <Toaster position="top-center" reverseOrder={false} />
      <RouterProvider router={router} />
    </ClerkProvider>
  );
}

export default App;

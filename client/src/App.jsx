import { ClerkProvider } from "@clerk/react";
import { CLERK_PUBLISHABLE_KEY } from "@/data";
import { RouterProvider } from "react-router-dom";
import router from "@/router";

function App() {
  return (
    <ClerkProvider publishableKey={CLERK_PUBLISHABLE_KEY}>
      <RouterProvider router={router} />
    </ClerkProvider>
  );
}

export default App;

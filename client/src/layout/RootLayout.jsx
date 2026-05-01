import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

const RootLayout = ({ children }) => {
  return (
    <div
      className="bg-bg min-h-screen text-text-primary 
    flex flex-col"
    >
      <Navbar />
      <main className="flex-1 space-y-20 w-full max-w-app">{children}</main>
      <Footer />
    </div>
  );
};

export default RootLayout;

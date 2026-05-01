import Logo from "/logo.png";
import { NavLink } from "react-router-dom";
import { Show, SignInButton, UserButton } from "@clerk/react";

const Navbar = () => {
  return (
    <header className="bg-surface flex justify-between items-center p-5 lg:px-10">
      {" "}
      <div className="flex items-center gap-5">
        {" "}
        <img
          src={Logo}
          alt="Aethercast"
          title="Aethercast"
          width={50}
          height={50}
          className="rounded-md"
        />{" "}
        <h1 className="text-2xl font-bold max-lg:hidden">Aethercast</h1>{" "}
      </div>{" "}
      <nav className="flex items-center gap-5 lg:gap-10 font-medium text-lg">
        <NavLink
          to={"/"}
          className={({ isActive }) =>
            `navlink ${isActive ? "text-text-secondary underline" : ""}`
          }
        >
          {" "}
          Home{" "}
        </NavLink>{" "}
        <NavLink
          to={`/join-room`}
          className={({ isActive }) =>
            `navlink ${isActive ? "text-text-secondary underline" : ""}`
          }
        >
          Join Room
        </NavLink>
      </nav>
      <div>
        <Show when="signed-out">
          <SignInButton className="btn" />
        </Show>
        <Show when="signed-in">
          <UserButton
            appearance={{
              elements: {
                userButtonAvatarBox: { width: "45px", height: "45px" },
              },
            }}
          />
        </Show>
      </div>
    </header>
  );
};

export default Navbar;

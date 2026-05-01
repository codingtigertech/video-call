import { Link } from "react-router-dom";

const Error = () => {
  return (
    <div>
      <h2>Error Page</h2>
      <Link
        to={"/"}
        className="px-6 py-3 rounded-md bg-blue-400 cursor-pointer"
      >
        Go to Home
      </Link>
    </div>
  );
};

export default Error;

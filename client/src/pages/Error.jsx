import { useNavigate } from "react-router-dom";

const Error = () => {
  const navigate = useNavigate();

  const navigateBack = () => {
    navigate("/");
  };

  return (
    <div>
      <h2>Error Page</h2>
      <button
        onClick={navigateBack}
        className="px-6 py-3 rounded-md bg-blue-400 cursor-pointer"
      >
        Go to Home
      </button>
    </div>
  );
};

export default Error;

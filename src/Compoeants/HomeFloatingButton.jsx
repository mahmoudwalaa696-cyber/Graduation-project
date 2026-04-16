import { Home } from "lucide-react";
import { useNavigate } from "react-router-dom";

const HomeFloatingButton = () => {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate("/")}
      className="
        fixed bottom-20 right-5
        bg-[#4db5ff] hover:bg-[#2671a3]
        text-white p-3 rounded-full
        shadow-lg
       hover:scale-110 transition duration-300
        z-50
      "
    >
      <Home size={22} />
    </button>
  );
};

export default HomeFloatingButton;
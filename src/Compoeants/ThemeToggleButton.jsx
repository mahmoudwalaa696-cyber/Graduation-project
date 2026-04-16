import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../Redux/ThemeSlice";
import { RiMoonFill, RiSunFill } from "react-icons/ri";

const ThemeToggleButton = () => {
  const dispatch = useDispatch();
  const mode = useSelector((state) => state.theme.mode);

  return (
    <button
      onClick={() => dispatch(toggleTheme())}
      className="fixed bottom-5 right-5 z-[999] p-3 rounded-full shadow-lg 
      bg-[#1f1f38] dark:bg-white hover:scale-110 transition"
    >
      {mode === "dark" ? (
        <RiSunFill className="text-gray-800 text-xl" />
      ) : (
        <RiMoonFill className=" text-yellow-400 text-xl" />
      )}
    </button>
  );
};

export default ThemeToggleButton;
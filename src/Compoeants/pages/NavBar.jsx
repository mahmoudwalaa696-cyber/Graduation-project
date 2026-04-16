import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { FaSignInAlt } from "react-icons/fa";
import { ShoppingCart } from "lucide-react";
import { Search } from "lucide-react";
import { MdFavoriteBorder } from "react-icons/md";
import { Logo } from "../../assets";
import { IoMdPersonAdd } from "react-icons/io";
import { FaBars } from "react-icons/fa6";
import { AiFillCaretDown } from "react-icons/ai";
import Swal from "sweetalert2";
import { logout } from "../../Redux/AuthSlice";
import { setSearchQuery } from "../../Redux/SearchSlice";
import "@fontsource/lobster";
const NavBar = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
const dispatch = useDispatch();

  const cart = useSelector((state) => state.cart.Products);
  const Favorite = useSelector((state) => state.favorite.Favorites);
  const userInfo = useSelector((state) => state.auth.user );
const searchQuery = useSelector((state)=>state.search.query)
const Theme_Select =useSelector((state)=> state.theme.mode)



  const categories = [
    { name: "All", path: "/" },
    { name: "Electronics", path: "/electronics" },
    { name: "Men's clothing", path: "/men" },
    { name: "Women's clothing", path: "/women" },
  ];

  const handeleSubmit = (e) => {
  e.preventDefault();

  if (searchQuery.trim()) {
    navigate(`/search?query=${encodeURIComponent(searchQuery.trim())}`);
  }
};

const handleLogout = () => {
 Swal.fire({
  title: "Do you want to log out?",
  icon: "question",
  showCancelButton: true,
  confirmButtonText: "Yes",
  cancelButtonText: "No",
  background: "#1f2937",
  color: "#fff",
  confirmButtonColor: "#4db5ff",
  cancelButtonColor: "#ef4444",
}).then((result) => {
  if (result.isConfirmed) {

    dispatch(logout()); // مهم

    Swal.fire({
      title: "Successful logout",
      icon: "success",
      background: "#1f2937",
      color: "#fff",
      confirmButtonColor: "#4db5ff",
      timer: 1500,
      showConfirmButton: false,
      toast: true,
      position: "bottom-end",
    });

    setTimeout(() => {
      navigate("/sign");
    }, 1500);
  }
});
};
  return (
    <div className="fixed w-full items-center  top-0 z-50 bg-white dark:bg-[#1f1f38] shadow-sm dark:shadow-[#4db5ff6c] ">
      {/* first nav */}
      <div
        className="container mx-auto px-3 md:px-0 flex flex-wrap justify-between 
      items-center py-1 gap-4 border-b-[1px] border-[#4db5ff8e] md:border-none"
      >
        {/* Logo */}
        <div className="text-md md:text-xl font-bold">
          <Link to="/" className="flex gap-1 items-center">
            <img src={Logo} alt="logo" className="w-9 h-9 md:w-12 md:h-12" />
            <div>
              <h1 className="font-poppins  text-gray-800 dark:text-white text-sm md:text-xl">
                W<span className="text-blue-500 font-semibold">M</span>
              </h1>
              <h3 className="font-semibold text-gray-800 dark:text-white text-[13px] md:text-[15px]">
                <span className="text-blue-500 font-semibold">Online</span>{" "}
                Store
              </h3>
            </div>
          </Link>
        </div>

        {/* Search */}
        <form
          onSubmit={handeleSubmit}
          className="flex items-center border border-[#4db5ff] rounded-full overflow-hidden"
        >
        <input
  type="text"
  placeholder="Search"
value={searchQuery}
onChange={(e) => dispatch(setSearchQuery(e.target.value))}  className="h-10 px-5 w-[100px]  md:w-[400px] outline-none"
/>

          <button
            type="submit"
            className=" px-3 h-10 bg-[#4db5ff] text-white flex items-center justify-center"
          >
            <Search />
          </button>
        </form>

        {/* Favorite + Cart */}
        <div className="hidden  md:flex items-center gap-4 md:p-2">
          <Link to="/favoriteCart" className="relative text-2xl dark:text-white">
            <MdFavoriteBorder />
            <span className="absolute -top-2 -right-2 bg-[#4db5ff] text-white text-xs px-1 rounded-full">
              {Favorite.length}
            </span>
          </Link>

          <Link to="/cart" className="relative text-2xl dark:text-white">
            <ShoppingCart />
            <span className="absolute -top-2 -right-2 bg-[#4db5ff] text-white text-xs px-1 rounded-full">
              {cart.length}
            </span>
          </Link>


       
        </div>

        <div
          onClick={() => setOpen(!open)}
          className=" md:hidden text-[#2f3e75] dark:text-white flex justify-end"
        >
          {!open ? (
            <FaBars className="text-[40px] transition-all duration-500 ease-in-out" />
          ) : (
            <AiFillCaretDown className="text-[40px] transition-all duration-500 ease-in-out" />
          )}
        </div>
      </div>

      <div
        className={`w-[250px] fixed -right-0 top-0 flex flex-col items-end mt-12 ${open ? "translate-x-0 ease-in-out" : "translate-x-full ease-in-out"}`}
      >
        {/* السهم */}

        <div className="rounded-xl  px-2 bg-[#1f1f38]  h-[280px]">
          {/* الأيقونات */}
          <div className="flex justify-center items-center gap-2  h-10 text-white">
            {/* Favorite */}
            <Link
              to="/favoriteCart"
              className="relative hover:bg-[#2f3e75] h-10 flex items-center rounded-md px-2 py-1"
            >
              <div className="text-2xl">
                <MdFavoriteBorder />
              </div>

              <span className="absolute top-2 right-2 transform translate-x-1/3 -translate-y-1/3 bg-[#4db5ff] text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                {Favorite.length}
              </span>
            </Link>

            {/* Cart */}
            <Link
              to="/cart"
              className="relative hover:bg-[#2f3e75] h-10 flex items-center rounded-md px-2 py-1"
            >
              <div className="text-2xl">
                <ShoppingCart />
              </div>

              <span className="absolute top-2 right-2 transform translate-x-1/3 -translate-y-1/3 bg-[#4db5ff] text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                {cart.length}
              </span>
            </Link>

            {/* Login */}
        <div className="flex items-center gap-4 ">


  <div className="flex md:hidden justify-center items-center gap-2 h-10 text-white px-2 ">

    {userInfo ? (
      <>
     {/* logout */}
        <button
          onClick={handleLogout}
          className="hover:bg-[#2f3e75] h-10 flex items-center rounded-md  px-2 py-1"
        >
          <FaSignInAlt className="text-2xl " />
        </button>

        {/* username (اختياري لو عايزة تظهره) */}
        <div className="text-xs px-2 text-[#4db5ff]">
          {userInfo?.username || userInfo?.email}
        </div>

  
      </>
    ) : (
      <>
        {/* Login */}
        <Link
          to="/login"
          className="hover:bg-[#2f3e75] h-10 flex items-center rounded-md px-2"
        >
          <FaSignInAlt className="text-2xl" />
        </Link>

        {/* Register */}
        <Link
          to="/sign"
          className="hover:bg-[#2f3e75] h-10 flex items-center rounded-md px-2"
        >
          <IoMdPersonAdd className="text-2xl" />
        </Link>
      </>
    )}

  </div>

</div>
          </div>

          <div className="w-full h-[1px] bg-[#4db5ff]"></div>

          <div className="grid grid-cols-1  h-10  rounded-md px-2 text-white">
            {categories.map((cat) => (
              <NavLink
                key={cat.path}
                to={cat.path}
                className={({ isActive }) =>
                  `px-8 py-3 mt-2 rounded-md text-md font-semibold transition
                  ${isActive ? "bg-[#4db5ff]" : "hover:bg-[#2f3e75]"}`
                }
              >
                {cat.name}
              </NavLink>
            ))}
          </div>
        </div>
      </div>

      {/* second nav */}
      <div className="hidden md:flex bg-[#1f1f38]  text-white shadow-md">
        <div className="container mx-auto flex items-center justify-between px-6 h-13">
          <div className="flex items-center gap-6">
            {categories.map((cat) => (
              <NavLink
                key={cat.path}
                to={cat.path}
                className={({ isActive }) =>
                  `px-3 py-4 rounded-md text-md font-semibold transition
                  ${isActive ? "bg-[#4db5ff]" : "hover:bg-[#2f3e75]"}`
                }
              >
                {cat.name}
              </NavLink>
            ))}
          </div>

          <div className="flex items-center gap-4">
            {userInfo ? (
              <div className="flex items-center gap-6">
            {userInfo?.username || userInfo?.email}
<button
  onClick={handleLogout}
  className="flex items-center gap-2 hover:text-[#4db5ff]"
>
  <FaSignInAlt className="text-[18px]" />
  Log out
</button>
            </div>) : (
              <>
                 <Link to="/sign"><IoMdPersonAdd className="text-[20px] hover:text-[#4db5ff]" /></Link>
              </>
            )}
     
    
          </div>
        </div>
      </div>
    </div>
  );
};

export default NavBar;

import axios from "axios";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Swal from "sweetalert2";
import { Favorites } from "../Redux/FavoriteSlice";
import { addToCart } from "../Redux/CartSlice";
import { MoonLoader } from "react-spinners";
import {
  FaStar,
  FaStarHalfAlt,
  FaRegStar,
  FaHeart,
  FaShoppingCart,
} from "react-icons/fa";

const SearchResult = () => {
  const location = useLocation();
  const dispatch = useDispatch();

  const query = new URLSearchParams(location.search).get("query") || "";

  const cartItems = useSelector((state) => state.cart.Products);
  const favItems = useSelector((state) => state.favorite.Favorites);

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);

      const res = await axios.get(
        "https://sandbox.mockerito.com/ecommerce/api/products"
      );

      setProducts(res.data);
      setLoading(false);
    };

    fetchData();
  }, []);

  const filtered = products.filter((p) =>
    p.title.toLowerCase().includes(query.toLowerCase())
  );

  const renderStars = (rate) => {
    const stars = [];
    const full = Math.floor(rate);
    const half = rate % 1 >= 0.5;

    for (let i = 0; i < full; i++) {
      stars.push(<FaStar key={"f" + i} className="text-yellow-400" />);
    }

    if (half) {
      stars.push(<FaStarHalfAlt className="text-yellow-400" />);
    }

    const empty = 5 - Math.ceil(rate);
    for (let i = 0; i < empty; i++) {
      stars.push(<FaRegStar key={"e" + i} className="text-yellow-400" />);
    }

    return stars;
  };

  return (
    <div className="w-full min-h-screen md:pt-36 bg-white dark:bg-gray-900 pt-28">

      {/* MODAL */}
     {selectedProduct && (
  <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
    <div className="bg-white dark:bg-[#1e293b] w-full max-w-2xl rounded-2xl relative shadow-[0_10px_40px_rgba(77,181,255,0.25)] overflow-hidden">

      {/* close button */}
      <button
        onClick={() => setSelectedProduct(null)}
        className="absolute top-4 right-4 text-gray-500 hover:text-red-500 text-xl"
      >
        ✕
      </button>

      <div className="grid md:grid-cols-2 gap-6 p-6">

        {/* image */}
        <div className="flex items-center justify-center bg-gray-50 dark:bg-[#111827] rounded-xl p-4">
          <img
            src={selectedProduct.image}
            className="h-64 object-contain"
            alt="product"
          />
        </div>

        {/* content */}
        <div className="flex flex-col justify-center">

          <h2 className="font-bold text-lg text-gray-900 dark:text-white">
            {selectedProduct.title}
          </h2>

          <p className="text-sm text-gray-500 mt-2">
            {selectedProduct.category}
          </p>

          <p className="text-sm text-gray-600 dark:text-gray-300 mt-3 line-clamp-4">
            {selectedProduct.description}
          </p>

          <div className="flex items-center gap-1 mt-3">
            {renderStars(selectedProduct.rating?.rate || 0)}
          </div>

          <h3 className="text-[#4db5ff] font-bold text-xl mt-3">
            ${selectedProduct.price}
          </h3>

          {/* buttons */}
        <div className="flex gap-3 mt-5">

  {/* Favorite */}
  <button
    onClick={() => {
      const isExist = favItems.find(
        (item) => item.id === selectedProduct.id
      );

      dispatch(Favorites(selectedProduct));

      Swal.fire({
        title: isExist ? "Removed!" : "Added!",
        text: isExist
          ? "Removed from favorites 💔"
          : "Added to favorites ❤️",
        icon: isExist ? "info" : "success",
        background: "#1f2937",
        color: "#fff",
        timer: 1500,
        showConfirmButton: false,
        toast: true,
        position: "bottom-end",
      });
    }}
    className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg flex items-center justify-center gap-2 transition"
  >
    <FaHeart />
    Favorite
  </button>

  {/* Cart */}
  <button
    onClick={() => {
      const isExist = cartItems.find(
        (item) => item.id === selectedProduct.id
      );

      dispatch(addToCart(selectedProduct));

      Swal.fire({
        title: isExist ? "Already in cart" : "Added to cart",
        text: isExist
          ? "Already exists 🛒"
          : "Added successfully 🛒",
        icon: isExist ? "warning" : "success",
        background: "#1f2937",
        color: "#fff",
        timer: 1500,
        showConfirmButton: false,
        toast: true,
        position: "bottom-end",
      });
    }}
    className="flex-1 bg-[#4db5ff] hover:bg-[#3aa0e6] text-white py-2 rounded-lg flex items-center justify-center gap-2 transition"
  >
    <FaShoppingCart />
    Cart
  </button>

</div>

        </div>
      </div>
    </div>
  </div>
)}

      {/* GRID */}
      <div className="container mx-auto px-4 pb-10 grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

        {loading && (
  <div className="flex justify-center items-center min-h-[50vh]">
    <MoonLoader
      color="#4db5ff"
      size={50}
      speedMultiplier={1}
    />
  </div>
)}

        {filtered.map((product) => {
          const isFav = favItems.some((i) => i.id === product.id);
          const isCart = cartItems.some((i) => i.id === product.id);

          return (
            <div
              key={product.id}
              onClick={() => setSelectedProduct(product)}
              className="relative rounded-xl bg-white dark:bg-[#22314b]
              p-4 border border-gray-200 dark:border-gray-700
              hover:border-[#4db5ff] hover:shadow-[0_4px_20px_rgba(77,181,255,0.2)]
              transition duration-300 group cursor-pointer"
            >

              <img
                src={product.image}
                className="h-48 mx-auto object-contain"
              />

              <h1 className="text-sm font-semibold mt-2 line-clamp-2">
                {product.title}
              </h1>

              <div className="flex items-center gap-1 mt-2">
                {renderStars(product.rating?.rate || 0)}
              </div>

              <h1 className="text-[#4db5ff] font-bold mt-2">
                ${product.price}
              </h1>

              {/* ICONS */}
             <div className="absolute right-3 top-1/2 -translate-y-1/2 flex flex-col gap-3 opacity-0 group-hover:opacity-100 transition duration-300">

  {/* Favorite */}
  <FaHeart
    onClick={(e) => {
      e.stopPropagation();

      const isExist = favItems.find(
        (item) => item.id === product.id
      );

      dispatch(Favorites(product));

      Swal.fire({
        title: isExist ? "Removed!" : "Added!",
        text: isExist
          ? "The product has been removed from favorites 💔"
          : "The product has been added to favorites ❤️",
        icon: isExist ? "info" : "success",
        background: "#1f2937",
        color: "#fff",
        confirmButtonColor: isExist ? "#ef4444" : "#3b82f6",
        timer: 1500,
        showConfirmButton: false,
        toast: true,
        position: "bottom-end",
      });
    }}
    className={`cursor-pointer transition text-xl ${
      isFav ? "text-red-500" : "text-gray-400"
    }`}
  />

  {/* Cart */}
  <FaShoppingCart
    onClick={(e) => {
      e.stopPropagation();

      const isExist = cartItems.find(
        (item) => item.id === product.id
      );

      dispatch(addToCart(product));

      Swal.fire({
        title: isExist ? "Already in cart" : "Added to cart",
        text: isExist
          ? "The product is already in your cart 🛒"
          : "Product added successfully 🛒",
        icon: isExist ? "warning" : "success",
        background: "#1f2937",
        color: "#fff",
        confirmButtonColor: "#4db5ff",
        timer: 1500,
        showConfirmButton: false,
        toast: true,
        position: "bottom-end",
      });
    }}
    className={`cursor-pointer transition text-xl ${
      isCart ? "text-[#4db5ff]" : "text-gray-400"
    }`}
/>

</div>

            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SearchResult;
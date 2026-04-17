import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FaHeart, FaShoppingCart } from "react-icons/fa";
import axios from "axios";
import Swal from "sweetalert2";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import { Favorites } from "../Redux/FavoriteSlice";
import { addToCart } from "../Redux/CartSlice";
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";
import { MoonLoader } from "react-spinners";
import About from "./About";
import Features from "./Features";
const AllProducts = () => {
  const dispatch = useDispatch();

  const cartItems = useSelector((state) => state.cart.Products);
  const favItems = useSelector((state) => state.favorite.Favorites);
  const [selectedProduct, setSelectedProduct] = useState(null);
  // const [selectedCategory, setSelectedCategory] = useState("All");

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const categories = [
    "All",
    "electronics",
    "men's clothing",
    "women's clothing",
  ];

  useEffect(() => {
    const getProducts = async () => {
      try {
        const res = await axios.get(
          "https://sandbox.mockerito.com/ecommerce/api/products"
        );

        setProducts(res.data);
        setLoading(false);
      } catch (err) {
        setError("Error fetching products", err);
      }
    };
    getProducts();
  }, []);

  const renderStars = (rate) => {
    const stars = [];
    const fullStars = Math.floor(rate);
    const hasHalfStar = rate % 1 >= 0.5;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<FaStar key={"full" + i} className="text-yellow-400" />);
    }

    if (hasHalfStar) {
      stars.push(<FaStarHalfAlt key="half" className="text-yellow-400" />);
    }

    const emptyStars = 5 - Math.ceil(rate);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<FaRegStar key={"empty" + i} className="text-yellow-400" />);
    }

    return stars;
  };

 return (
  <div className="bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
    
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

 <About/>
    {/* PRODUCTS */}
    <div className="container mx-auto py-3 px-8 pb-5">

{loading && (
  <div className="fixed inset-0 flex items-center justify-center bg-white/60 dark:bg-gray-900/60 z-50">
    <MoonLoader color="#4db5ff" size={50} speedMultiplier={1} />
  </div>
)}

      {error && (
        <p className="text-red-500">{error}</p>
      )}

      {categories.slice(1).map((cat) => {
        const filtered = products.filter((p) => p.category === cat);

        return (
          <div key={cat} className="pb-20 ">

            <h2 className="text-3xl text-[#4db5ff]  font-bold mb-5 pb-2 pt-5 border-b-2 border-[#4db5ff]  inline-block capitalize">
              {cat}
            </h2>

            <Swiper
              modules={[Navigation]}
              spaceBetween={40}
              slidesPerView={4}
              navigation
              breakpoints={{
                320: { slidesPerView: 1 },
                640: { slidesPerView: 2 },
                768: { slidesPerView: 3 },
                1024: { slidesPerView: 4 },
              }}
            >

              {filtered.map((product) => {

                const isFav = favItems.find(
                  (item) => item.id === product.id
                );

                const isInCart = cartItems.find(
                  (item) => item.id === product.id
                );

                return (
                  <SwiperSlide key={product.id} className="">

                  <div
  onClick={() => setSelectedProduct(product)}
  className="
    bg-white dark:bg-[#1e293b]
    p-2
    border border-gray-200 dark:border-gray-600
    hover:border-[#4db5ff] dark:hover:border-[#4db5ff]
    hover:shadow-xl dark:hover:shadow-[0_0_12px_#4db5ff22]
    transition duration-300
    group flex flex-col cursor-pointer
   shadow-sm text-start
  "
>

  <div className="absolute right-3 top-1/2 -translate-y-1/2 flex flex-col gap-3 opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition duration-300">

        <FaHeart
                       onClick={(e) => {
                         e.stopPropagation();
   
                         const isExist = favItems.find(
                           (item) => item.id === product.id,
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
                         isFav ? "text-red-500" : "text-gray-400 dark:text-gray-400"
                       }`}
                     />

     <FaShoppingCart
                        onClick={(e) => {
                          e.stopPropagation();
    
                          const isExist = cartItems.find(
                            (item) => item.id === product.id,
                          );
    
                          dispatch(addToCart(product));
    
                          Swal.fire({
                            title: isExist ? "Already in cart" : "Added to cart",
                            text: isExist
                              ? "The product is already in your cart 🛒"
                              : "Product added successfully 🛒",
                            icon: isExist ? "warning" : "success",
                            background: "#1f2937" ,
                            color: "#fff",
                            confirmButtonColor: "#4db5ff",
                            timer: 1500,
                            showConfirmButton: false,
                            toast: true,
                            position: "bottom-end",
                          });
                        }}
                        className={`cursor-pointer transition text-xl ${
                          isInCart ? "text-[#4db5ff]" : "text-gray-400 dark:text-gray-400"
                        }`}
                      />

  </div>

  <img
    src={product.image}
    className="max-h-[250px] object-contain"
    alt=""
  />

  <h1 className="text-sm font-semibold text-gray-800 dark:text-gray-100 mt-3 line-clamp-2">
    {product.title}
  </h1>

  <div className="flex items-center gap-1 mt-2">
    {renderStars(product.rating?.rate || 0)}
    <span className="text-xs text-gray-500 dark:text-gray-400 ml-2">
      ({product.rating?.count || 0})
    </span>
  </div>

  <h1 className="text-md font-semibold text-[#4db5ff] mt-3">
    ${product.price}
  </h1>

</div>
                  </SwiperSlide>
                );
              })}

            </Swiper>
          </div>
        );
      })}
    </div>

<Features/>
   
  </div>
);
};

export default AllProducts;
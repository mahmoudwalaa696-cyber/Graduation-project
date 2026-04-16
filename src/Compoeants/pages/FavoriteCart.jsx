import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  FaStar,
  FaStarHalfAlt,
  FaRegStar,
  FaShoppingCart,
} from "react-icons/fa";
import { Trash2 } from "lucide-react";
import Swal from "sweetalert2";
import { addToCart } from "../../Redux/CartSlice";
import { clearAllItemsFavorites } from "../../Redux/FavoriteSlice";

const FavoriteCart = () => {
  const dispatch = useDispatch();
  const [selectedProduct, setSelectedProduct] = useState(null);

  const favorites = useSelector((state) => state.favorite.Favorites);
  const cartItems = useSelector((state) => state.cart.Products);

  // ⭐ stars
  const renderStars = (rate) => {
    const stars = [];
    const fullStars = Math.floor(rate);
    const hasHalfStar = rate % 1 >= 0.5;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<FaStar key={i} className="text-yellow-400" />);
    }

    if (hasHalfStar) {
      stars.push(<FaStarHalfAlt key="half" className="text-yellow-400" />);
    }

    const emptyStars = 5 - Math.ceil(rate);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<FaRegStar key={"e" + i} className="text-yellow-400" />);
    }

    return stars;
  };

  return (
    <div className="w-full pt-24 md:pt-28 pb-10 bg-white dark:bg-gray-900">

      {/* MODAL */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-[#1e293b] w-full max-w-2xl rounded-2xl relative shadow-[0_10px_40px_rgba(77,181,255,0.25)] overflow-hidden">

            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 text-gray-500 hover:text-red-500 text-xl"
            >
              ✕
            </button>

            <div className="grid md:grid-cols-2 gap-6 p-6">

              <div className="flex items-center justify-center bg-gray-50 dark:bg-[#111827] rounded-xl p-4">
                <img
                  src={selectedProduct.image}
                  className="h-64 object-contain"
                  alt=""
                />
              </div>

              <div className="flex flex-col justify-center">

                <h2 className="font-bold text-lg text-gray-900 dark:text-white">
                  {selectedProduct.title}
                </h2>

                <p className="text-sm text-gray-500 mt-2">
                  {selectedProduct.category}
                </p>

                <div className="flex items-center gap-1 mt-3">
                  {renderStars(selectedProduct.rating?.rate || 0)}
                </div>

                <h3 className="text-[#4db5ff] font-bold text-xl mt-3">
                  ${selectedProduct.price}
                </h3>

                <button
                  onClick={() => dispatch(addToCart(selectedProduct))}
                  className="mt-5 bg-[#4db5ff] hover:bg-[#3aa0e6] text-white py-2 rounded-lg flex items-center justify-center gap-2 transition"
                >
                  <FaShoppingCart />
                  Add to Cart
                </button>

              </div>
            </div>
          </div>
        </div>
      )}

      {/* PRODUCTS */}
      <div className="container mx-auto px-5 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

      {favorites.length === 0 ? (
  <div className="col-span-full min-h-[60vh] flex flex-col items-center justify-center text-center">
    <p className="text-3xl font-bold text-gray-400">
      No favorites yet 💔
    </p>
  </div>
        ) : (
          favorites.map((item) => {
            const isInCart = cartItems.find((p) => p.id === item.id);

            return (
              <div
                key={item.id}
                onClick={() => setSelectedProduct(item)}
                className="
                  bg-white dark:bg-[#1e293b]
                  p-4
                  border border-gray-200 dark:border-gray-600
                  hover:border-[#4db5ff]
                  hover:shadow-[0_0_15px_rgba(77,181,255,0.25)]
                  transition duration-300
                  rounded-xl
                  cursor-pointer
                  group
                "
              >

                <div className="bg-gray-50 dark:bg-[#111827] rounded-lg p-3 flex justify-center">
                  <img
                    src={item.image}
                    alt=""
                    className="h-40 object-contain"
                  />
                </div>

                <h2 className="text-sm font-semibold text-gray-800 dark:text-gray-100 mt-3 line-clamp-2">
                  {item.title}
                </h2>

                <div className="flex items-center gap-1 mt-2">
                  {renderStars(item.rating?.rate || 0)}
                </div>

                <p className="text-[#4db5ff] font-semibold mt-2">
                  ${item.price}
                </p>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    dispatch(addToCart(item));

                    Swal.fire({
                      title: isInCart ? "Already in cart" : "Added to cart",
                      icon: isInCart ? "warning" : "success",
                      background: "#1f2937",
                      color: "#fff",
                      confirmButtonColor: "#4db5ff",
                      timer: 1500,
                      showConfirmButton: false,
                      toast: true,
                      position: "bottom-end",
                    });
                  }}
                  className="
                    w-full h-10 mt-3
                    bg-[#4db5ff] hover:bg-[#3aa0e6]
                    text-white rounded-lg
                    transition
                  "
                >
                  Add to Cart
                </button>

              </div>
            );
          })
        )}
      </div>

  {/* DELETE ALL */}
{favorites.length > 0 && (
  <div className="container mx-auto px-5 mt-10 flex justify-end">
    <button
      onClick={() => dispatch(clearAllItemsFavorites())}
      className="
        w-full md:w-64 flex items-center justify-center gap-2
        bg-red-500 hover:bg-red-600 text-white
        h-12 rounded-lg transition font-semibold
      "
    >
      Delete All
      <Trash2 size={18} />
    </button>
  </div>
)}
    </div>
  );
};

export default FavoriteCart;
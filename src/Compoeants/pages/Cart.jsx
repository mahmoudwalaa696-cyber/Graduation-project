import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Trash2, X } from "lucide-react";
import {
  clearAllItems,
  decrement,
  deleteItem,
  increment,
} from "../../Redux/CartSlice";

const Cart = () => {
  const products = useSelector((state) => state.cart.Products);
  const dispatch = useDispatch();

  const subtotal = products.reduce(
    (a, b) => a + Number(b.price) * (b.quantity || 0),
    0
  );

  return (
    <div className="mt-14 md:pt-36 bg-white dark:bg-gray-900 min-h-screen">

    {products.length === 0 ? (
  <div className="min-h-[60vh] flex flex-col items-center justify-center text-center">
    <h2 className="text-3xl font-bold text-gray-400">
      Your cart is empty
    </h2>
    <p className="text-gray-500 mt-2">
      Browse products and add them to your cart.
    </p>
  </div>
      ) : (
        <div className="flex flex-col lg:flex-row justify-between mx-3 sm:mx-5 mt-6 sm:mt-10 gap-6">

          {/* PRODUCTS */}
          <div className="flex-1 space-y-6">
            {products.map((item) => (
              <div
                key={item.id}
             className="
bg-white dark:bg-[#1e293b]
border border-gray-200 dark:border-gray-700
rounded-2xl p-4 sm:p-5
shadow-sm
hover:shadow-[0_0_15px_rgba(77,181,255,0.25)]
hover:border-[#4db5ff]
transition duration-300
"
              >

                {/* DELETE ICON */}
                <div
                  className="flex justify-end mb-2 cursor-pointer"
                  onClick={() => dispatch(deleteItem(item.id))}
                >
                  <X className="text-gray-400 hover:text-red-500 transition" />
                </div>

                <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 ">

                  {/* IMAGE */}
                  <div className="w-full sm:w-40 md:w-48 h-40 md:h-48 flex-shrink-0 bg-gray-50 dark:bg-[#111827] rounded-xl p-2">
                    <img
                      src={item.image}
                      alt="product"
                      className="w-full h-full object-contain"
                    />
                  </div>

                  {/* DETAILS */}
                  <div className="flex-1 w-full ">

                    <div className="flex flex-col sm:flex-row justify-between gap-2">
                      <h1 className="font-semibold text-base sm:text-lg text-gray-800 dark:text-gray-100 line-clamp-2">
                        {item.title}
                      </h1>

                      <div className="text-left sm:text-right">
                        <h3 className="text-gray-400 text-xs sm:text-sm">
                          Price
                        </h3>
                        <h3 className="font-bold text-[#4db5ff]">
                          ${Number(item.price).toFixed(2)}
                        </h3>
                      </div>
                    </div>

                    <h4 className="text-gray-500 text-sm">
                      {item.category}
                    </h4>

                    <p className="text-gray-600 dark:text-gray-300 text-xs sm:text-sm line-clamp-2">
                      {item.description}
                    </p>

                    {/* QUANTITY */}
                    <div className="flex gap-3 items-center mt-3">

                      <button
                        className="w-8 h-8 rounded-full bg-[#4db5ff] hover:bg-[#3aa0e6] text-white transition"
                        onClick={() => dispatch(increment(item.id))}
                      >
                        +
                      </button>

                      <p className="h-8 w-10 rounded bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                        {item.quantity}
                      </p>

                      <button
                        className="w-8 h-8 rounded-full bg-red-500 hover:bg-red-600 text-white transition"
                        onClick={() => dispatch(decrement(item.id))}
                      >
                        -
                      </button>
                    </div>

                    <div className="w-full h-[1px] bg-gray-200 dark:bg-gray-700 my-3"></div>

                    {/* TOTAL */}
                    <div className="flex justify-between items-center">
                      <h3 className="text-gray-400 text-xs sm:text-sm">
                        Total
                      </h3>
                      <h1 className="text-lg sm:text-xl font-bold text-[#4db5ff]">
                        $
                        {(Number(item.price) * (item.quantity || 0)).toFixed(2)}
                      </h1>
                    </div>

                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* SUMMARY */}
          <div className="
            w-full lg:w-80
            bg-white dark:bg-[#1e293b]
            border border-gray-200 dark:border-gray-700
            shadow-lg rounded-2xl p-5
            flex flex-col gap-5
            sticky lg:top-10 h-fit
          ">

            <h2 className="text-base sm:text-lg font-semibold text-gray-700 dark:text-gray-200">
              Cart Summary
            </h2>

            <div className="flex justify-between items-center">
              <h3 className="text-gray-400 text-sm">Subtotal</h3>
              <h1 className="text-lg sm:text-xl font-bold text-[#4db5ff]">
                ${subtotal.toFixed(2)}
              </h1>
            </div>

            <div className="w-full h-[1px] bg-gray-300 dark:bg-gray-700"></div>

            <button
              onClick={() => dispatch(clearAllItems())}
              className="
                flex items-center justify-center gap-2
                text-sm sm:text-lg font-semibold
                bg-red-500 hover:bg-red-600
                text-white h-10 sm:h-12 w-full
                rounded-lg transition
              "
            >
              Delete All
              <Trash2 size={18} />
            </button>

          </div>

        </div>
      )}
    </div>
  );
};

export default Cart;
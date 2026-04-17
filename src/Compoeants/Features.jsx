import React from 'react'
import { FaShippingFast, FaStar, FaUsers } from 'react-icons/fa'


const Features = () => {
  return (
    <div>
          {/* FEATURES */}
        <div className="grid md:grid-cols-3 gap-6 mt-16 pb-16 ">

          {/* CARD 1 */}
          <div className="bg-white dark:bg-[#1e293b] p-6 rounded-xl border border-gray-200 dark:border-gray-600 hover:border-[#4db5ff] hover:shadow-xl transition text-center">
            <FaUsers className="text-3xl text-[#4db5ff] mx-auto mb-4" />
            <h3 className="font-semibold text-lg mb-2">Our Mission</h3>
            <p className="text-sm text-gray-500">
              Deliver high quality products with the best user experience.
            </p>
          </div>

          {/* CARD 2 */}
          <div className="bg-white dark:bg-[#1e293b] p-6 rounded-xl border border-gray-200 dark:border-gray-600 hover:border-[#4db5ff] hover:shadow-xl transition text-center">
            <FaShippingFast className="text-3xl text-[#4db5ff] mx-auto mb-4" />
            <h3 className="font-semibold text-lg mb-2">Fast Delivery</h3>
            <p className="text-sm text-gray-500">
              We ensure quick and safe delivery to your doorstep.
            </p>
          </div>

          {/* CARD 3 */}
          <div className="bg-white dark:bg-[#1e293b] p-6 rounded-xl border border-gray-200 dark:border-gray-600 hover:border-[#4db5ff] hover:shadow-xl transition text-center">
            <FaStar className="text-3xl text-[#4db5ff] mx-auto mb-4" />
            <h3 className="font-semibold text-lg mb-2">Top Quality</h3>
            <p className="text-sm text-gray-500">
              All our products are carefully selected for quality.
            </p>
          </div>

        </div>
    </div>
  )
}

export default Features
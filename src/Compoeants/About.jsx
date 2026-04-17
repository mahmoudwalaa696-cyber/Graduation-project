import React from "react";


const About = () => {
  return (
    <div className="bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 min-h-screen">

      <div className="container mx-auto px-6 py-16">

        {/* TITLE */}
        <h1 className="text-4xl font-bold text-[#4db5ff] border-b-2 border-[#4db5ff] inline-block pb-2 mb-10">
          About Us
        </h1>

        {/* SECTION 1 */}
        <div className="grid md:grid-cols-2 gap-10 items-center">

          <div>
            <h2 className="text-2xl font-semibold mb-4">
              Who We Are
            </h2>

            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              We are an e-commerce platform dedicated to providing the best
              products with high quality and great prices. Our goal is to give
              you a smooth and enjoyable shopping experience.
            </p>
          </div>

          <div className="bg-gray-50 dark:bg-[#1e293b] p-6 rounded-2xl shadow-lg hover:shadow-[0_0_20px_#4db5ff33] transition">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3081/3081559.png"
              alt="about"
              className="w-full h-60 object-contain"
            />
          </div>
        </div>

      

      </div>
    </div>
  );
};

export default About;
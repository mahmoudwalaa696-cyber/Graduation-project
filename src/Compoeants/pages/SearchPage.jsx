import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

const SearchPage = () => {
  const location = useLocation();
  const query = new URLSearchParams(location.search).get("query") || "";

  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  const filteredProducts = products.filter((item) =>
    item.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="container mx-auto px-4 mt-24">
      <h2 className="text-2xl font-bold mb-6">
        Search Results for: <span className="text-blue-500">"{query}"</span>
      </h2>

      {filteredProducts.length === 0 ? (
        <p>No results found</p>
      ) : (
        filteredProducts.map((item) => (
          <div key={item.id}>{item.title}</div>
        ))
      )}
    </div>
  );
};

export default SearchPage;
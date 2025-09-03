"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

export const Products = (props) => {
  const [product, setProduct] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => setProduct(data.products));
  }, []);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {product.map((product) => (
        <div
          key={product.id}
          className="bg-white shadow rounded p-4"
        >
          <img
            src={product.thumbnail}
            alt="Product"
            className="w-full h-60 object-cover rounded mb-4"
          />
          <h3 className="text-lg font-medium text-gray-800 line-clamp-1">
            {product.title}
          </h3>
          <p className="text-gray-500 text-sm line-clamp-2">
            {product.description}
          </p>
          <p className="text-blue-600 font-bold mt-2">${product.price}</p>
          <a href={`/productin/${product.id}`} className="bg-blue-500 text-white px-4 py-2 rounded-lg">
            Add to cart
          </a>
        </div>
      ))}
    </div>
  );
};

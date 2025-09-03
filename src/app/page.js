import { React } from "react";
import { Header } from "@/component/header";
import { Top } from "@/component/top";
import { Products } from "@/component/product";
import { Button } from "@/components/ui/button";

export default async function App() {
  const response = await fetch("https://dummyjson.com/products");
  const { products } = await response.json();

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <Top />

      <main className="p-6 max-w-6xl mx-auto">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">Products</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.slice(0, 4).map((product) => (
            <div key={product.id} className="bg-white shadow rounded p-4">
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
              <a href={`/allpro/${product.id}`} className="bg-blue-500 text-white px-4 py-2 rounded-lg">
                Add to cart
              </a>
            </div>
          ))}
        </div>

        <div className="w-full flex justify-center mt-5">
          <a href="allpro"
            className="bg-blue-600 text-white px-3 py-1 rounded-lg cursor-pointer hover:bg-blue-800">
            view all product
          </a>
        </div>
      </main>
    </div>
  );
}

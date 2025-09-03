import { React } from "react";
import { Header } from "@/component/header";
import { Products } from "@/component/product";
import { Button } from "@/components/ui/button";

export default async function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="p-6 max-w-6xl mx-auto">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">Products</h2>

        <Products />
      </main>
    </div>
  );
}

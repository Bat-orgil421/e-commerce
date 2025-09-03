"use client";

export const Header = (props) => {
  return (
    <header class="bg-white shadow p-2 flex justify-center sticky top-0 ">
      <h1 class="text-lg font-bold text-gray-800 ">E-Commerce</h1>
      {/* <div class="flex flex-row gap-x-4">
        <div class="flex flex-row gap-x-2 items-center">
          <input
            placeholder="Search"
            class="border-x rounded-full text-sm w-38 h-6 shadow-md "
          ></input>
          <Button variant="outline">Go</Button>
        </div>
        <button className="text-gray-600 hover:text-gray-800">🛒 Cart</button>
      </div> */}
    </header>
  );
};

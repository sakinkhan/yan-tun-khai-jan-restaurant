import Image from "next/image";
import React from "react";
import CartButton from "../buttons/CartButton";
import Link from "next/link";

const FoodCard = ({ food }) => {
  const { title, foodImg, category, price, id } = food;
  //   console.log(food);

  return (
    <div className="bg-gray-200 rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition duration-300 flex flex-col">
      {/* Image */}
      <div className="relative w-full h-52">
        <Image src={foodImg} alt={title} fill className="object-cover" />
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col grow">
        <h3 className="text-lg font-semibold text-gray-800 mb-1">{title}</h3>

        <p className="text-sm text-gray-500 mb-2">{category}</p>

        <p className="text-xl font-bold text-green-600 mb-4">৳{price}</p>

        {/* Buttons */}
        <div className="mt-auto flex gap-2">
          <CartButton food={food}></CartButton>

          <Link
            href={`/foods/${id}`}
            className="flex-1 bg-gray-300 border-2 border-gray-600 text-black text-center py-2 rounded-lg hover:bg-gray-100"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FoodCard;

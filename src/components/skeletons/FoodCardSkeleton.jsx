import React from "react";

const FoodCardSkeleton = () => {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden animate-pulse">
      {/* Image Placeholder */}
      <div className="w-full h-52 bg-gray-300"></div>

      {/* Content Placeholder */}
      <div className="p-4">
        <div className="h-4 bg-gray-300 rounded w-3/4 mb-3"></div>
        <div className="h-3 bg-gray-200 rounded w-1/3 mb-4"></div>
        <div className="h-5 bg-gray-300 rounded w-1/4 mb-6"></div>

        <div className="flex gap-2">
          <div className="flex-1 h-10 bg-gray-300 rounded-xl"></div>
          <div className="flex-1 h-10 bg-gray-200 rounded-xl"></div>
        </div>
      </div>
    </div>
  );
};

export default FoodCardSkeleton;

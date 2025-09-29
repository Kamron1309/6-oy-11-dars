import React from "react";
import { Link } from "react-router-dom";
import { FaRegHeart, FaHeart } from "react-icons/fa";
import { LuShoppingBag } from "react-icons/lu";
import { useSelector } from "react-redux";

const Header = () => {
  const { data: cartData } = useSelector((state) => state.cartSlice);
  const { data: likeData } = useSelector((state) => state.likeSlice);

  const cartItemsCount = cartData.reduce((total, item) => total + item.count, 0);
  const likeItemsCount = likeData.length;

  return (
    <header className="w-[90%] m-auto flex items-center justify-between gap-5 py-4 border-b border-gray-200 sticky top-0 bg-white z-50">
      <Link to="/" className="text-2xl font-bold text-blue-600 hover:text-blue-700 transition-colors">
        ShopHub
      </Link>
      
      <nav className="flex items-center gap-8">
        <Link 
          to={"/"} 
          className="text-gray-700 hover:text-blue-600 transition-colors font-medium text-lg"
        >
          Home
        </Link>
        <Link 
          to={"/like"} 
          className="text-gray-700 hover:text-blue-600 transition-colors font-medium text-lg"
        >
          Wishlist
        </Link>
        <Link 
          to={"/cart"} 
          className="text-gray-700 hover:text-blue-600 transition-colors font-medium text-lg"
        >
          Cart
        </Link>
      </nav>
      
      <div className="flex items-center gap-6">
        <Link to={"/like"} className="relative p-3 text-gray-700 hover:text-red-500 transition-colors group">
          {likeItemsCount > 0 ? (
            <FaHeart className="text-2xl text-red-500" />
          ) : (
            <FaRegHeart className="text-2xl group-hover:text-red-500" />
          )}
          {likeItemsCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center font-bold">
              {likeItemsCount}
            </span>
          )}
        </Link>
        
        <Link to={"/cart"} className="relative p-3 text-gray-700 hover:text-blue-600 transition-colors group">
          <LuShoppingBag className="text-2xl group-hover:text-blue-600" />
          {cartItemsCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center font-bold">
              {cartItemsCount}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
};

export default Header;
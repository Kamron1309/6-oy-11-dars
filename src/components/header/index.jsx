// import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { FaRegHeart } from "react-icons/fa";
// import { LuShoppingBag } from "react-icons/lu";
// import { useSelector } from "react-redux";

// const Header = () => {
//   const [search, setSearch] = useState("");
//   const navigate = useNavigate();

//   // 🟢 Redux’dan ma’lumot olish (yangi struktura bo‘yicha)
//   const likeData = useSelector((state) => state.like?.data || []);
//   const cartData = useSelector((state) => state.cart?.data || []);

//   const handleSearch = (e) => {
//     e.preventDefault();
//     if (search.trim()) {
//       navigate(`/search?q=${search}`);
//       setSearch("");
//     }
//   };

//   return (
//     <header className="bg-white shadow-md sticky top-0 z-50">
//       <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        
//         {/* Logo */}
//         <Link to="/" className="text-xl font-bold text-blue-600">
//           Shop
//         </Link>

//         {/* Search bar */}
//         <form onSubmit={handleSearch} className="flex-1 mx-6 flex items-center">
//           <input
//             type="text"
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             placeholder="Qidiruv..."
//             className="w-full border rounded-l-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
//           />
//           <button
//             type="submit"
//             className="bg-blue-600 text-white px-4 py-2 rounded-r-lg hover:bg-blue-700 transition"
//           >
//             Qidirish
//           </button>
//         </form>

//         {/* Actions with badge */}
//         <div className="flex items-center gap-5 text-gray-700">
//           {/* Like */}
//           <Link to="/like" className="relative hover:text-red-500 transition">
//             <FaRegHeart size={22} />
//             {likeData.length > 0 && (
//               <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs rounded-full px-1">
//                 {likeData.length}
//               </span>
//             )}
//           </Link>

//           {/* Cart */}
//           <Link to="/cart" className="relative hover:text-blue-600 transition">
//             <LuShoppingBag size={24} />
//             {cartData.length > 0 && (
//               <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs rounded-full px-1">
//                 {cartData.length}
//               </span>
//             )}
//           </Link>
//         </div>
//       </div>
//     </header>
//   );
// };

// export default Header;


// import React, { useState, useEffect } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { FaRegHeart } from "react-icons/fa";
// import { LuShoppingBag } from "react-icons/lu";
// import { useSelector } from "react-redux";
// import axios from "axios";

// const Header = () => {
//   const [search, setSearch] = useState("");
//   const [categories, setCategories] = useState([]);
//   const [showCategories, setShowCategories] = useState(false);
//   const navigate = useNavigate();

//   const likeData = useSelector((state) => state.like?.data || []);
//   const cartData = useSelector((state) => state.cart?.data || []);

//   useEffect(() => {
//     const fetchCategories = async () => {
//       try {
//         const response = await axios.get('https://dummyjson.com/products/categories');
//         setCategories(response.data.slice(0, 8));
//       } catch (error) {
//         console.error('Error fetching categories:', error);
//       }
//     };
//     fetchCategories();
//   }, []);

//   const handleSearch = (e) => {
//     e.preventDefault();
//     if (search.trim()) {
//       navigate(`/search?q=${search}`);
//       setSearch("");
//     }
//   };

//   const formatCategoryName = (name) =>
//     name.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');

//   const getCategorySlug = (name) => name.toLowerCase().replace(/\s+/g, '-');

//   return (
//     <header className="bg-white shadow-md sticky top-0 z-50">
//       <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">

//         <Link to="/" className="text-xl font-bold text-blue-600">ShopHub</Link>

//         <div className="relative hidden md:block">
//           <button
//             onMouseEnter={() => setShowCategories(true)}
//             onMouseLeave={() => setShowCategories(false)}
//             className="flex items-center gap-1 px-4 py-2 text-gray-700 hover:text-blue-600 font-medium"
//           >
//             Categories
//             <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//             </svg>
//           </button>

//           {showCategories && (
//             <div
//               className="absolute top-full left-0 mt-1 w-64 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50"
//               onMouseEnter={() => setShowCategories(true)}
//               onMouseLeave={() => setShowCategories(false)}
//             >
//               {categories.map((category) => (
//                 <Link
//                   key={category}
//                   to={`/category/${getCategorySlug(category)}`}
//                   className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
//                   onClick={() => setShowCategories(false)}
//                 >
//                   {formatCategoryName(category)}
//                 </Link>
//               ))}
//               <div className="border-t border-gray-200 mt-2 pt-2">
//                 <Link
//                   to="/"
//                   className="block px-4 py-2 text-blue-600 hover:bg-blue-50 font-medium transition-colors"
//                   onClick={() => setShowCategories(false)}
//                 >
//                   View All Categories
//                 </Link>
//               </div>
//             </div>
//           )}
//         </div>

//         <form onSubmit={handleSearch} className="flex-1 mx-6 max-w-2xl">
//           <div className="flex items-center">
//             <input
//               type="text"
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               placeholder="Search products..."
//               className="w-full border border-r-0 rounded-l-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
//             />
//             <button
//               type="submit"
//               className="bg-blue-600 text-white px-6 py-2 rounded-r-lg hover:bg-blue-700 transition whitespace-nowrap"
//             >
//               Search
//             </button>
//           </div>
//         </form>

//         <div className="flex items-center gap-5 text-gray-700">
//           <Link to="/like" className="relative hover:text-red-500 transition group">
//             <FaRegHeart size={22} className="group-hover:scale-110 transition-transform" />
//             {likeData.length > 0 && (
//               <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
//                 {likeData.length}
//               </span>
//             )}
//           </Link>

//           <Link to="/cart" className="relative hover:text-blue-600 transition group">
//             <LuShoppingBag size={24} className="group-hover:scale-110 transition-transform" />
//             {cartData.length > 0 && (
//               <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
//                 {cartData.length}
//               </span>
//             )}
//           </Link>
//         </div>

//       </div>
//     </header>
//   );
// };

// export default Header;



import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaRegHeart } from "react-icons/fa";
import { LuShoppingBag } from "react-icons/lu";
import { useSelector } from "react-redux";

const Header = () => {
  const [search, setSearch] = useState("");
  const [showCategories, setShowCategories] = useState(false);
  const navigate = useNavigate();

  const likeData = useSelector((state) => state.like?.data || []);
  const cartData = useSelector((state) => state.cart?.data || []);

  // Static categories - ishonchli ro'yxat
  const categories = [
    "smartphones",
    "laptops",
    "fragrances", 
    "skincare",
    "groceries",
    "home-decoration",
    "furniture",
    "tops"
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/search?q=${search}`);
      setSearch("");
    }
  };

  const formatCategoryName = (name) => {
    return name.split('-').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <Link to="/" className="text-xl font-bold text-blue-600">
            ShopHub
          </Link>

          {/* Categories Dropdown */}
          <div className="relative hidden md:block">
            <button
              onMouseEnter={() => setShowCategories(true)}
              onMouseLeave={() => setShowCategories(false)}
              className="flex items-center gap-1 px-4 py-2 text-gray-700 hover:text-blue-600 font-medium"
            >
              Categories
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {showCategories && (
              <div 
                className="absolute top-full left-0 mt-1 w-64 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50"
                onMouseEnter={() => setShowCategories(true)}
                onMouseLeave={() => setShowCategories(false)}
              >
                {categories.map((category) => (
                  <Link
                    key={category}
                    to={`/category/${category}`}
                    className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                    onClick={() => setShowCategories(false)}
                  >
                    {formatCategoryName(category)}
                  </Link>
                ))}
                <div className="border-t border-gray-200 mt-2 pt-2">
                  <Link
                    to="/"
                    className="block px-4 py-2 text-blue-600 hover:bg-blue-50 font-medium transition-colors"
                    onClick={() => setShowCategories(false)}
                  >
                    View All Categories
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Search bar */}
          <form onSubmit={handleSearch} className="flex-1 mx-6 max-w-2xl">
            <div className="flex items-center">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products..."
                className="w-full border border-r-0 rounded-l-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="submit"
                className="bg-blue-600 text-white px-6 py-2 rounded-r-lg hover:bg-blue-700 transition whitespace-nowrap"
              >
                Search
              </button>
            </div>
          </form>

          {/* Actions with badge */}
          <div className="flex items-center gap-5 text-gray-700">
            {/* Like */}
            <Link to="/like" className="relative hover:text-red-500 transition group">
              <FaRegHeart size={22} className="group-hover:scale-110 transition-transform" />
              {likeData.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {likeData.length}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link to="/cart" className="relative hover:text-blue-600 transition group">
              <LuShoppingBag size={24} className="group-hover:scale-110 transition-transform" />
              {cartData.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartData.length}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
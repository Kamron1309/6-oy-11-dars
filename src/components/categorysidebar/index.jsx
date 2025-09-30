// import React, { useState, useEffect } from "react";
// import { Link, useLocation } from "react-router-dom";
// import axios from "axios";

// const CategorySidebar = () => {
//   const [categories, setCategories] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const location = useLocation();

//   useEffect(() => {
//     const fetchCategories = async () => {
//       try {
//         console.log("Fetching categories from API...");
//         const response = await axios.get('https://dummyjson.com/products/categories');
//         console.log("API Response:", response.data);
        
//         // Ma'lumotlarni tekshirish va qayta ishlash
//         if (Array.isArray(response.data)) {
//           setCategories(response.data);
//         } else {
//           console.error("Unexpected API response format:", response.data);
//           setCategories([]);
//         }
//       } catch (error) {
//         console.error('Error fetching categories:', error);
//         setError(error.message);
//         // Fallback categories
//         setCategories([
//           "smartphones",
//           "laptops",
//           "fragrances", 
//           "skincare",
//           "groceries",
//           "home-decoration"
//         ]);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchCategories();
//   }, []);

//   // Category nomini formatlash
//   const formatCategoryName = (category) => {
//     try {
//       // Agar category string bo'lsa
//       if (typeof category === 'string') {
//         return category.split('-').map(word => 
//           word.charAt(0).toUpperCase() + word.slice(1)
//         ).join(' ');
//       }
      
//       // Agar category object bo'lsa
//       if (typeof category === 'object' && category !== null) {
//         const name = category.name || category.slug || String(category);
//         return name.split('-').map(word => 
//           word.charAt(0).toUpperCase() + word.slice(1)
//         ).join(' ');
//       }
      
//       // Boshqa hollarda
//       return String(category);
//     } catch (err) {
//       console.error('Error formatting category name:', err, category);
//       return 'Unknown Category';
//     }
//   };

//   // Category slug yaratish
//   const getCategorySlug = (category) => {
//     try {
//       let categoryName;
      
//       if (typeof category === 'string') {
//         categoryName = category;
//       } else if (typeof category === 'object' && category !== null) {
//         categoryName = category.slug || category.name || String(category);
//       } else {
//         categoryName = String(category);
//       }
      
//       return categoryName.toLowerCase().replace(/\s+/g, '-');
//     } catch (err) {
//       console.error('Error creating category slug:', err, category);
//       return 'unknown-category';
//     }
//   };

//   // Category nomini olish
//   const getCategoryDisplayName = (category) => {
//     return formatCategoryName(category);
//   };

//   if (loading) {
//     return (
//       <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
//         <h3 className="font-semibold text-gray-900 mb-4">Categories</h3>
//         <div className="space-y-2">
//           {Array.from({ length: 8 }).map((_, idx) => (
//             <div key={idx} className="h-4 bg-gray-200 rounded animate-pulse"></div>
//           ))}
//         </div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
//         <h3 className="font-semibold text-gray-900 mb-4">Categories</h3>
//         <div className="text-red-500 text-sm">
//           Error loading categories. Using fallback list.
//         </div>
//         <nav className="space-y-2 mt-4">
//           <Link
//             to="/"
//             className={`block px-3 py-2 rounded-lg transition-colors ${
//               location.pathname === '/' 
//                 ? 'bg-blue-100 text-blue-700 font-medium' 
//                 : 'text-gray-700 hover:bg-gray-100'
//             }`}
//           >
//             All Products
//           </Link>
//           {categories.map((category, index) => (
//             <Link
//               key={index}
//               to={`/category/${getCategorySlug(category)}`}
//               className="block px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
//             >
//               {getCategoryDisplayName(category)}
//             </Link>
//           ))}
//         </nav>
//       </div>
//     );
//   }

//   console.log("Rendering categories:", categories);

//   return (
//     <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 sticky top-24">
//       <h3 className="font-semibold text-gray-900 text-lg mb-4">Categories</h3>
//       <nav className="space-y-2">
//         <Link
//           to="/"
//           className={`block px-3 py-2 rounded-lg transition-colors ${
//             location.pathname === '/' 
//               ? 'bg-blue-100 text-blue-700 font-medium' 
//               : 'text-gray-700 hover:bg-gray-100'
//           }`}
//         >
//           All Products
//         </Link>
        
//         {categories.map((category, index) => {
//           const categorySlug = getCategorySlug(category);
//           const displayName = getCategoryDisplayName(category);
//           const isActive = location.pathname === `/category/${categorySlug}`;
          
//           return (
//             <Link
//               key={categorySlug}
//               to={`/category/${categorySlug}`}
//               className={`block px-3 py-2 rounded-lg transition-colors ${
//                 isActive
//                   ? 'bg-blue-100 text-blue-700 font-medium' 
//                   : 'text-gray-700 hover:bg-gray-100'
//               }`}
//             >
//               {displayName}
//             </Link>
//           );
//         })}
//       </nav>
//     </div>
//   );
// };

// export default CategorySidebar;


import React from "react";
import { Link, useLocation } from "react-router-dom";

const CategorySidebar = () => {
  const location = useLocation();

  // Static categories - ishonchli ro'yxat
  const categories = [
    "smartphones",
    "laptops",
    "fragrances",
    "skincare",
    "groceries",
    "home-decoration",
    "furniture",
    "tops",
    "womens-dresses",
    "womens-shoes",
    "mens-shirts",
    "mens-shoes",
    "mens-watches",
    "womens-watches",
    "womens-bags",
    "womens-jewellery",
    "sunglasses",
    "automotive",
    "motorcycle",
    "lighting"
  ];

  const formatCategoryName = (name) => {
    return name.split('-').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 sticky top-24">
      <h3 className="font-semibold text-gray-900 text-lg mb-4">Categories</h3>
      <nav className="space-y-2">
        <Link
          to="/"
          className={`block px-3 py-2 rounded-lg transition-colors ${
            location.pathname === '/' 
              ? 'bg-blue-100 text-blue-700 font-medium' 
              : 'text-gray-700 hover:bg-gray-100'
          }`}
        >
          All Products
        </Link>
        
        {categories.map((category) => {
          const categorySlug = category;
          const isActive = location.pathname === `/category/${categorySlug}`;
          
          return (
            <Link
              key={categorySlug}
              to={`/category/${categorySlug}`}
              className={`block px-3 py-2 rounded-lg transition-colors ${
                isActive
                  ? 'bg-blue-100 text-blue-700 font-medium' 
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              {formatCategoryName(category)}
            </Link>
          );
        })}
      </nav>
    </div>
  );
};

export default CategorySidebar;
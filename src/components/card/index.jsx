// import React from "react";
// import { FaRegHeart, FaHeart } from "react-icons/fa";
// import { Button } from "antd";
// import { useDispatch, useSelector } from "react-redux";
// import { getData } from "../../redux/cart-slice";
// import { addToLike, removeFromLike } from "../../redux/like-slice";
// import toast from "react-hot-toast";
// import { Link } from "react-router-dom";

// const Card = (props) => {
//   const dispatch = useDispatch();
//   const { thumbnail, title, price, id, brand } = props;
//   const { data: likeData } = useSelector((state) => state.likeSlice);
  
//   const isLiked = likeData.find((item) => item.id === id);

//   const handleLike = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
    
//     if (isLiked) {
//       dispatch(removeFromLike(id));
//       toast.success("Product removed from wishlist");
//     } else {
//       dispatch(addToLike(props));
//       toast.success("Product added to wishlist");
//     }
//   };

//   const handleAddToCart = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
    
//     dispatch(getData(props));
//     toast.success("Product added to cart");
//   };

//   return (
//     <Link to={`/product/${id}`} className="block">
//       <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-[1.02] border border-gray-100">
//         <div className="relative">
//           <img 
//             src={thumbnail} 
//             alt={title}
//             className="w-full h-48 object-cover"
//           />
//           <button 
//             onClick={handleLike}
//             className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg hover:bg-white transition-all duration-200 hover:scale-110"
//           >
//             {isLiked ? (
//               <FaHeart className="text-red-500 text-lg" />
//             ) : (
//               <FaRegHeart className="text-gray-600 text-lg hover:text-red-500" />
//             )}
//           </button>
          
//           {brand && (
//             <span className="absolute top-3 left-3 bg-blue-600 text-white px-2 py-1 rounded-full text-xs font-medium">
//               {brand}
//             </span>
//           )}
//         </div>

//         <div className="p-4">
//           <h3 className="font-semibold text-gray-800 line-clamp-2 mb-2 h-12 text-sm">
//             {title}
//           </h3>
          
//           <div className="flex items-center justify-between mb-3">
//             <span className="text-lg font-bold text-green-600">${price}</span>
//             <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">In stock</span>
//           </div>

//           <Button
//             type="primary"
//             onClick={handleAddToCart}
//             className="w-full bg-blue-600 hover:bg-blue-700 border-none h-10 font-semibold"
//           >
//             Add to Cart
//           </Button>
//         </div>
//       </div>
//     </Link>
//   );
// };

// export default Card;


// import React from "react";
// import { FaRegHeart, FaHeart } from "react-icons/fa";
// import { Button } from "antd";
// import { useDispatch, useSelector } from "react-redux";
// import { getData } from "../../redux/cart-slice";
// import { addToLike, removeFromLike } from "../../redux/like-slice";
// import toast from "react-hot-toast";
// import { Link } from "react-router-dom";

// const Card = (props) => {
//   const dispatch = useDispatch();
//   const { thumbnail, title, price, id, brand, images } = props;
//   const { data: likeData } = useSelector((state) => state.likeSlice);
  
//   const isLiked = likeData.find((item) => item.id === id);

//   const handleLike = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
    
//     if (isLiked) {
//       dispatch(removeFromLike(id));
//       toast.success("Product removed from wishlist");
//     } else {
//       dispatch(addToLike(props));
//       toast.success("Product added to wishlist");
//     }
//   };

//   const handleAddToCart = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
    
//     dispatch(getData(props));
//     toast.success("Product added to cart");
//   };

//   // Surat yuklanmasa, fallback surat
//   const handleImageError = (e) => {
//     console.log("Image failed to load, using fallback:", thumbnail);
//     e.target.src = "https://via.placeholder.com/300x200/4F46E5/FFFFFF?text=No+Image";
//     e.target.alt = "Image not available";
//   };

//   console.log("Card rendering - ID:", id, "Thumbnail:", thumbnail);

//   return (
//     <Link to={`/product/${id}`} className="block">
//       <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-[1.02] border border-gray-100">
//         <div className="relative">
//           <div className="w-full h-48 bg-gray-200 flex items-center justify-center overflow-hidden">
//             <img 
//               src={thumbnail} 
//               alt={title}
//               className="w-full h-full object-cover"
//               onError={handleImageError}
//               loading="lazy"
//             />
//           </div>
//           <button 
//             onClick={handleLike}
//             className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg hover:bg-white transition-all duration-200 hover:scale-110"
//           >
//             {isLiked ? (
//               <FaHeart className="text-red-500 text-lg" />
//             ) : (
//               <FaRegHeart className="text-gray-600 text-lg hover:text-red-500" />
//             )}
//           </button>
          
//           {brand && (
//             <span className="absolute top-3 left-3 bg-blue-600 text-white px-2 py-1 rounded-full text-xs font-medium">
//               {brand}
//             </span>
//           )}
//         </div>

//         <div className="p-4">
//           <h3 className="font-semibold text-gray-800 line-clamp-2 mb-2 h-12 text-sm">
//             {title}
//           </h3>
          
//           <div className="flex items-center justify-between mb-3">
//             <span className="text-lg font-bold text-green-600">${price}</span>
//             <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">In stock</span>
//           </div>

//           <Button
//             type="primary"
//             onClick={handleAddToCart}
//             className="w-full bg-blue-600 hover:bg-blue-700 border-none h-10 font-semibold"
//           >
//             Add to Cart
//           </Button>
//         </div>
//       </div>
//     </Link>
//   );
// };

// export default Card;


// import React from "react";
// import { FaRegHeart, FaHeart } from "react-icons/fa";
// import { Button } from "antd";
// import { useDispatch, useSelector } from "react-redux";
// import { getData } from "../../redux/cart-slice";
// import { addToLike, removeFromLike } from "../../redux/like-slice";
// import toast from "react-hot-toast";
// import { Link } from "react-router-dom";

// const Card = (props) => {
//   const dispatch = useDispatch();
//   const { thumbnail, title, price, id, brand, images } = props;
//   const { data: likeData } = useSelector((state) => state.likeSlice);
  
//   const isLiked = likeData.find((item) => item.id === id);

//   // Thumbnail ni tekshirish va to'g'rilash
//   const validThumbnail = thumbnail && thumbnail.startsWith('http') 
//     ? thumbnail 
//     : `https://via.placeholder.com/300x200/4F46E5/FFFFFF?text=Product+${id}`;

//   const handleLike = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
    
//     if (isLiked) {
//       dispatch(removeFromLike(id));
//       toast.success("Product removed from wishlist");
//     } else {
//       dispatch(addToLike(props));
//       toast.success("Product added to wishlist");
//     }
//   };

//   const handleAddToCart = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
    
//     dispatch(getData(props));
//     toast.success("Product added to cart");
//   };

//   // Surat yuklanmasa, fallback surat
//   const handleImageError = (e) => {
//     console.log("Image failed to load, using fallback:", validThumbnail);
//     e.target.src = "https://via.placeholder.com/300x200/4F46E5/FFFFFF?text=No+Image";
//     e.target.alt = "Image not available";
//   };

//   console.log("Card rendering - ID:", id, "Thumbnail:", validThumbnail);

//   return (
//     <Link to={`/product/${id}`} className="block">
//       <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-[1.02] border border-gray-100">
//         <div className="relative">
//           <div className="w-full h-48 bg-gray-200 flex items-center justify-center overflow-hidden">
//             <img 
//               src={validThumbnail} 
//               alt={title}
//               className="w-full h-full object-cover"
//               onError={handleImageError}
//               loading="lazy"
//             />
//           </div>
//           <button 
//             onClick={handleLike}
//             className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg hover:bg-white transition-all duration-200 hover:scale-110"
//           >
//             {isLiked ? (
//               <FaHeart className="text-red-500 text-lg" />
//             ) : (
//               <FaRegHeart className="text-gray-600 text-lg hover:text-red-500" />
//             )}
//           </button>
          
//           {brand && (
//             <span className="absolute top-3 left-3 bg-blue-600 text-white px-2 py-1 rounded-full text-xs font-medium">
//               {brand}
//             </span>
//           )}
//         </div>

//         <div className="p-4">
//           <h3 className="font-semibold text-gray-800 line-clamp-2 mb-2 h-12 text-sm">
//             {title}
//           </h3>
          
//           <div className="flex items-center justify-between mb-3">
//             <span className="text-lg font-bold text-green-600">${price}</span>
//             <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">In stock</span>
//           </div>

//           <Button
//             type="primary"
//             onClick={handleAddToCart}
//             className="w-full bg-blue-600 hover:bg-blue-700 border-none h-10 font-semibold"
//           >
//             Add to Cart
//           </Button>
//         </div>
//       </div>
//     </Link>
//   );
// };

// export default Card;


import React from "react";
import { FaRegHeart, FaHeart } from "react-icons/fa";
import { Button } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { getData } from "../../redux/cart-slice";
import { addToLike, removeFromLike } from "../../redux/like-slice";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

const Card = (props) => {
  const dispatch = useDispatch();
  const { thumbnail, title, price, id, brand } = props;
  const { data: likeData } = useSelector((state) => state.likeSlice);
  
  const isLiked = likeData.find((item) => item.id === id);

  // Thumbnail ni tekshirish - batafsil debug
  console.log("🖼️ Card props:", props);
  
  const validThumbnail = thumbnail 
    ? (thumbnail.startsWith('http') ? thumbnail : `https://dummyjson.com${thumbnail}`)
    : `https://via.placeholder.com/300x200/4F46E5/FFFFFF?text=Product+${id}`;

  console.log("🖼️ Final thumbnail URL:", validThumbnail);

  const handleLike = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (isLiked) {
      dispatch(removeFromLike(id));
      toast.success("Product removed from wishlist");
    } else {
      dispatch(addToLike(props));
      toast.success("Product added to wishlist");
    }
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    dispatch(getData(props));
    toast.success("Product added to cart");
  };

  const handleImageError = (e) => {
    console.error("❌ Image load error:", validThumbnail);
    e.target.src = "https://via.placeholder.com/300x200/4F46E5/FFFFFF?text=Image+Error";
  };

  const handleImageLoad = (e) => {
    console.log("✅ Image loaded successfully:", validThumbnail);
  };

  return (
    <Link to={`/product/${id}`} className="block">
      <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-[1.02] border border-gray-100">
        <div className="relative">
          {/* Image container with border for visibility */}
          <div className="w-full h-48 bg-gray-100 border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden">
            <img 
              src={validThumbnail} 
              alt={title}
              className="w-full h-full object-cover"
              onError={handleImageError}
              onLoad={handleImageLoad}
              loading="lazy"
            />
          </div>
          <button 
            onClick={handleLike}
            className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg hover:bg-white transition-all duration-200 hover:scale-110"
          >
            {isLiked ? (
              <FaHeart className="text-red-500 text-lg" />
            ) : (
              <FaRegHeart className="text-gray-600 text-lg hover:text-red-500" />
            )}
          </button>
          
          {brand && (
            <span className="absolute top-3 left-3 bg-blue-600 text-white px-2 py-1 rounded-full text-xs font-medium">
              {brand}
            </span>
          )}
        </div>

        <div className="p-4">
          <h3 className="font-semibold text-gray-800 line-clamp-2 mb-2 h-12 text-sm">
            {title}
          </h3>
          
          <div className="flex items-center justify-between mb-3">
            <span className="text-lg font-bold text-green-600">${price}</span>
            <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">In stock</span>
          </div>

          <Button
            type="primary"
            onClick={handleAddToCart}
            className="w-full bg-blue-600 hover:bg-blue-700 border-none h-10 font-semibold"
          >
            Add to Cart
          </Button>
        </div>
      </div>
    </Link>
  );
};

export default Card;
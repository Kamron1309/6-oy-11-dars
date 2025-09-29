import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getData } from "../../redux/cart-slice";
import { addToLike, removeFromLike } from "../../redux/like-slice";
import { useAxios } from "../../hooks/useAxios";
import { Skeleton, Button } from "antd";
import toast from "react-hot-toast";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { data: products, loading } = useAxios("products");
  const { data: likeData } = useSelector((state) => state.likeSlice);
  
  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    if (products.length > 0) {
      const foundProduct = products.find(p => p.id === parseInt(id));
      setProduct(foundProduct);
    }
  }, [products, id]);

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Skeleton.Image active className="!w-full !h-96" />
          <div>
            <Skeleton active paragraph={{ rows: 8 }} />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-6xl mx-auto p-6 text-center py-12">
        <div className="max-w-md mx-auto">
          <h2 className="text-3xl font-bold text-gray-600 mb-4">
            Product Not Found
          </h2>
          <p className="text-gray-500 mb-8 text-lg">
            The product you're looking for doesn't exist or has been removed.
          </p>
          <Link
            to="/"
            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const isLiked = likeData.find(item => item.id === product.id);
  const images = [product.thumbnail, ...(product.images || [])];

  const handleLike = () => {
    if (isLiked) {
      dispatch(removeFromLike(product.id));
      toast.success("Removed from wishlist");
    } else {
      dispatch(addToLike(product));
      toast.success("Added to wishlist");
    }
  };

  const handleAddToCart = () => {
    dispatch(getData(product));
    toast.success("Added to cart");
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Breadcrumb */}
      <nav className="flex items-center space-x-2 text-sm text-gray-500 mb-8">
        <Link to="/" className="hover:text-blue-600">Home</Link>
        <span>/</span>
        <Link to="/" className="hover:text-blue-600 capitalize">{product.category}</Link>
        <span>/</span>
        <span className="text-gray-900 font-medium line-clamp-1">{product.title}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Product Images */}
        <div>
          <div className="mb-4 bg-white rounded-xl border border-gray-200 p-4">
            <img
              src={images[selectedImage]}
              alt={product.title}
              className="w-full h-96 object-contain rounded-lg"
            />
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2">
            {images.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`flex-shrink-0 w-20 h-20 border-2 rounded-lg overflow-hidden transition-all ${
                  selectedImage === index 
                    ? "border-blue-500 ring-2 ring-blue-200" 
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <img
                  src={image}
                  alt={`${product.title} ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              {product.title}
            </h1>
            
            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.floor(product.rating)
                        ? "text-yellow-400"
                        : "text-gray-300"
                    }`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
                <span className="ml-2 text-gray-600 font-medium">
                  {product.rating} • {product.reviews || 0} reviews
                </span>
              </div>
              
              <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                {product.stock} in stock
              </span>
            </div>

            <div className="flex items-center gap-4 mb-6">
              <span className="text-4xl font-bold text-green-600">
                ${product.price}
              </span>
              {product.discountPercentage && (
                <span className="text-xl text-red-500 line-through">
                  ${(product.price * (1 + product.discountPercentage / 100)).toFixed(2)}
                </span>
              )}
            </div>
          </div>

          <p className="text-gray-700 text-lg leading-relaxed">
            {product.description}
          </p>

          <div className="space-y-3">
            <div className="flex">
              <span className="font-semibold text-gray-900 w-32">Brand:</span>
              <span className="text-gray-700">{product.brand}</span>
            </div>
            <div className="flex">
              <span className="font-semibold text-gray-900 w-32">Category:</span>
              <span className="text-gray-700 capitalize">{product.category}</span>
            </div>
            <div className="flex">
              <span className="font-semibold text-gray-900 w-32">SKU:</span>
              <span className="text-gray-700">#{product.id}</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 pt-6">
            <Button
              type="primary"
              size="large"
              onClick={handleAddToCart}
              className="flex-1 bg-blue-600 hover:bg-blue-700 h-14 text-lg font-semibold border-none"
            >
              Add to Cart
            </Button>
            
            <Button
              size="large"
              onClick={handleLike}
              className={`flex items-center justify-center w-14 h-14 border-2 text-lg ${
                isLiked 
                  ? "text-red-500 border-red-500 hover:bg-red-50" 
                  : "text-gray-600 border-gray-300 hover:bg-gray-50"
              }`}
            >
              {isLiked ? '❤️' : '🤍'}
            </Button>
          </div>

          {/* Features */}
          <div className="border-t border-gray-200 pt-6">
            <h3 className="font-semibold text-gray-900 mb-4 text-lg">Product Features</h3>
            <ul className="text-gray-600 space-y-2">
              <li className="flex items-center">
                <svg className="w-5 h-5 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Free shipping on orders over $100
              </li>
              <li className="flex items-center">
                <svg className="w-5 h-5 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                30-day return policy
              </li>
              <li className="flex items-center">
                <svg className="w-5 h-5 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                24/7 customer support
              </li>
              <li className="flex items-center">
                <svg className="w-5 h-5 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Secure payment processing
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
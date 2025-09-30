import React from "react";
import { useParams, Link } from "react-router-dom";
import { useAxios } from "../../hooks/useAxios";
import Card from "../../components/card";
import SkeltonComponent from "../../components/skeleton";

const CategoryProducts = () => {
  const { categoryName } = useParams();
  const { data = [], loading, error } = useAxios(`products/category/${categoryName}`);

  const formattedName = categoryName?.replace(/-/g, " ");

  // Debug: ma'lumotlarni tekshirish
  React.useEffect(() => {
    if (data.length > 0) {
      console.log("📦 CATEGORY PRODUCTS DATA:", data);
      console.log("🖼️ First product thumbnails:", data[0]?.thumbnail);
      console.log("🖼️ First product images:", data[0]?.images);
    }
  }, [data]);

  return (
    <div className="py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center space-x-2 text-sm text-gray-500 mb-8">
        <Link to="/" className="hover:text-blue-600">
          Home
        </Link>
        <span>/</span>
        <Link to="/" className="hover:text-blue-600 capitalize">
          {formattedName}
        </Link>
        <span>/</span>
        <span className="text-gray-900 font-medium capitalize">
          {formattedName}
        </span>
      </nav>

      {/* Title & count */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2 capitalize">
          {formattedName}
        </h1>
        {!loading && !error && (
          <p className="text-gray-600">{data.length} products found</p>
        )}
      </div>

      {/* Products grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <SkeltonComponent />
        </div>
      ) : data.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {data.map((product) => (
            <div key={product.id} className="border border-blue-200 rounded-lg p-2">
              <Card {...product} />
              {/* Debug info */}
              <div className="mt-2 text-xs text-gray-500">
                <div>ID: {product.id}</div>
                <div>Thumb: {product.thumbnail ? "✅" : "❌"}</div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <h3 className="text-2xl font-semibold text-gray-600">
            No products found in this category
          </h3>
          <p className="text-gray-500 mt-2">Please try another category</p>
          <Link
            to="/"
            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors mt-4"
          >
            Back to Home
          </Link>
        </div>
      )}
    </div>
  );
};

export default CategoryProducts;
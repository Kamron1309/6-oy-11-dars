import React from "react";
import { useSearchParams, Link } from "react-router-dom";
import { useAxios } from "../../hooks/useAxios";
import Card from "../../components/card";
import SkeltonComponent from "../../components/skeleton";

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q");
  const { data = [], loading } = useAxios(`products/search?q=${query}`);

  return (
    <div className="py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center space-x-2 text-sm text-gray-500 mb-8">
        <Link to="/" className="hover:text-blue-600">
          Home
        </Link>
        <span>/</span>
        <span className="text-gray-900 font-medium">
          Search Results
        </span>
      </nav>

      {/* Title & count */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Search Results for "{query}"
        </h1>
        {!loading && (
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
            <Card key={product.id} {...product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <h3 className="text-2xl font-semibold text-gray-600">
            No products found
          </h3>
          <p className="text-gray-500 mt-2">
            No results found for "{query}". Try different keywords.
          </p>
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

export default SearchResults;
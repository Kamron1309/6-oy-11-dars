// import React from "react";
// import { useAxios } from "../../hooks/useAxios";
// import Card from "../../components/card";
// import SkeltonComponent from "../../components/skeleton";

// const Home = () => {
//   const { data, loading } = useAxios("products");
  
//   return (
//     <div className="py-8">
//       <div className="text-center mb-12">
//         <h1 className="text-4xl font-bold text-gray-900 mb-4">
//           Welcome to ShopHub
//         </h1>
//         <p className="text-xl text-gray-600 max-w-2xl mx-auto">
//           Discover amazing products at great prices. Shop with confidence and enjoy fast delivery.
//         </p>
//       </div>

//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//         {loading ? (
//           <SkeltonComponent />
//         ) : (
//           data.map((value) => <Card key={value.id} {...value} />)
//         )}
//       </div>

//       {!loading && data.length === 0 && (
//         <div className="text-center py-12">
//           <h3 className="text-2xl font-semibold text-gray-600">
//             No products found
//           </h3>
//           <p className="text-gray-500 mt-2">
//             Please try again later
//           </p>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Home;


import React from "react";
import { useAxios } from "../../hooks/useAxios";
import Card from "../../components/card";
import SkeltonComponent from "../../components/skeleton";

const Home = () => {
  const { data, loading } = useAxios("products");
  
  return (
    <div className="py-4">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Welcome to ShopHub
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Discover amazing products at great prices. Shop with confidence and enjoy fast delivery.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
        {loading ? (
          <SkeltonComponent />
        ) : (
          data.map((value) => <Card key={value.id} {...value} />)
        )}
      </div>

      {!loading && data.length === 0 && (
        <div className="text-center py-12">
          <h3 className="text-2xl font-semibold text-gray-600">
            No products found
          </h3>
          <p className="text-gray-500 mt-2">
            Please try again later
          </p>
        </div>
      )}
    </div>
  );
};

export default Home;
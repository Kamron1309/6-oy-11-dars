// import { createBrowserRouter } from "react-router-dom";
// import Home from "../pages/home";
// import Cart from "../pages/cart";
// import Like from "../pages/like";
// import ProductDetail from "../pages/product-detail";
// import CategoryProducts from "../pages/category-products";
// import SearchResults from "../pages/search-results";
// import MainLayout from "../components/main-layout";

// export const router = createBrowserRouter([
//   {
//     path: "/",
//     element: <MainLayout />,
//     children: [
//       {
//         index: true,
//         element: <Home />,
//       },
//       {
//         path: "cart",
//         element: <Cart />,
//       },
//       {
//         path: "like",
//         element: <Like />,
//       },
//       {
//         path: "product/:id",
//         element: <ProductDetail />,
//       },
//       {
//         path: "category/:categoryName",
//         element: <CategoryProducts />,
//       },
//       {
//         path: "search",
//         element: <SearchResults />,
//       },
//     ],
//   },
// ]);


import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/home";
import Cart from "../pages/cart";
import Like from "../pages/like";
import ProductDetail from "../pages/product-detail";
import CategoryProducts from "../pages/category-products";
import SearchResults from "../pages/search-results";
import MainLayout from "../components/main-layout";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "cart",
        element: <Cart />,
      },
      {
        path: "like",
        element: <Like />,
      },
      {
        path: "product/:id",
        element: <ProductDetail />,
      },
      {
        path: "category/:categoryName",
        element: <CategoryProducts />,
      },
      {
        path: "search",
        element: <SearchResults />,
      },
    ],
  },
]);
// import React from "react";
// import Header from "../header";
// import { Outlet } from "react-router-dom";
// import { Toaster } from "react-hot-toast";

// const MainLayout = () => {
//   return (
//     <>
//       <Header />
//       <main className="w-[90%] m-auto min-h-screen">
//         <Outlet />
//         <Toaster 
//           position="top-right"
//           toastOptions={{
//             duration: 3000,
//             style: {
//               background: '#363636',
//               color: '#fff',
//             },
//           }}
//         />
//       </main>
//     </>
//   );
// };

// export default MainLayout;


import React from "react";
import Header from "../header";
import CategorySidebar from "../CategorySidebar";
import { Outlet } from "react-router-dom";
import { Toaster } from "react-hot-toast";

const MainLayout = () => {
  return (
    <div>
      <Header />
      <div className="flex gap-6 max-w-screen-xl mx-auto px-4 py-6">
        <CategorySidebar />
        <main className="flex-1">
          <Outlet />
        </main>
      </div>
      <Toaster position="top-right" />
    </div>
  );
};

export default MainLayout;

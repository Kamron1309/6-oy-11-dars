import React from "react";
import Header from "../header";
import { Outlet } from "react-router-dom";
import { Toaster } from "react-hot-toast";

const MainLayout = () => {
  return (
    <>
      <Header />
      <main className="w-[90%] m-auto min-h-screen">
        <Outlet />
        <Toaster 
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: '#363636',
              color: '#fff',
            },
          }}
        />
      </main>
    </>
  );
};

export default MainLayout;
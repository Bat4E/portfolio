// src/components/Layout.jsx
import Header from "./Header.jsx";
import { Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <>
      <Header />
      <main className="debug max-w-full rounded-md bg-gray-900 py-6 shadow-md">
        <Outlet />
      </main>
    </>
  );
}

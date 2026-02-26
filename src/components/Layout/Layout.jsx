import React from "react";
import { Outlet } from "react-router-dom";
import AuthPage from "../AuthPage/AuthPage";

export default function Layout() {
  return (
    <>
      <AuthPage />
      <Outlet />
    </>
  );
}

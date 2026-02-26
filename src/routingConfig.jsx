import { createBrowserRouter } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import Login from "./pages/Login/Login";
import Post from "./pages/Post/Post";
import Profile from "./pages/Profile/Profile";
import Register from "./pages/Register/Register";
import AuthPage from "./components/AuthPage/AuthPage";
import AuthGuard from "./Guards/AuthGuard";
import PostGuard from "./Guards/PostGuard";
import PostDetails from "./pages/PostDetails/PostDetails";
import ChangePasswordPage from "./pages/ChangePasswordPage/ChangePasswordPage";

export const routes = createBrowserRouter([
  {
    path: "",
    element: <Layout />,
    children: [
      {
        index: true,
        element: (
          <PostGuard>
            <Post />
          </PostGuard>
        ),
      },
      // { path: "post", element: <Post /> },
      {
        path: "login",
        element: (
          <AuthGuard>
            <Login />
          </AuthGuard>
        ),
      },
      {
        path: "register",
        element: (
          <AuthGuard>
            <Register />
          </AuthGuard>
        ),
      },
      {
        path: "change-password",
        element: (
          <PostGuard>
            <ChangePasswordPage />
          </PostGuard>
        ),
      },

      {
        path: "profile",
        element: (
          <PostGuard>
            <Profile />
          </PostGuard>
        ),
      },
      {
        path: "details/:id",
        element: (
          <PostGuard>
            <PostDetails />
          </PostGuard>
        ),
      },
    ],
  },
]);

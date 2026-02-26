import {
  Avatar,
  Button,
  Dropdown,
  DropdownDivider,
  DropdownHeader,
  DropdownItem,
} from "flowbite-react";
import { useContext } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { AuthContext } from "../../Context/AuthContext";

export default function AuthPage() {
  const navigate = useNavigate();
  const { token, setToken, userData } = useContext(AuthContext);
  const { name, email, photo } = userData || {};
  // console.log(userData, "from Navbarrrrrrrr");

  function logout() {
    localStorage.removeItem("token");
    setToken();
    navigate("/login");
  }

  return (
    <div className=" flex flex-col items-center p-4">
      {/* الجزء الثابت */}
      <h1 className="text-5xl font-bold text-white my-10 text-center">
        Welcome to Social Media App ✨
      </h1>
      <div className="flex gap-6 mb-10">
        {token ? (
          <>
            {" "}
            <p
              onClick={() => navigate("/change-password")}
              className="text-center text-sm mt-4 cursor-pointer text-purple-400 hover:underline"
            >
              Change Password
            </p>
            <Button
              outline={true}
              // gradientDuoTone="purpleToPink"
              onClick={() => navigate("/profile")}
              className="w-48 text-white border-white"
            >
              Go to Profile
            </Button>
            <Button
              outline={true}
              // gradientDuoTone="pinkToPurple"
              onClick={() => navigate("/")}
              className="w-48 text-white border-white"
            >
              Go to Posts
            </Button>
            <Dropdown
              arrowIcon={false}
              inline
              label={<Avatar alt="User settings" img={photo} rounded />}
            >
              <DropdownHeader>
                <span className="block text-sm">{name}</span>
                <span className="block truncate text-sm font-medium">
                  {email}
                </span>
              </DropdownHeader>
              <DropdownDivider />
              <DropdownItem onClick={logout}>Sign out</DropdownItem>
            </Dropdown>
          </>
        ) : (
          <>
            {" "}
            <Button
              // gradientDuoTone="purpleToPink"
              onClick={() => navigate("/login")}
              className="w-40"
            >
              Login
            </Button>
            <Button
              // gradientDuoTone="pinkToPurple"
              onClick={() => navigate("/register")}
              className="w-40"
            >
              Register
            </Button>
          </>
        )}
      </div>
    </div>
  );

  // return (
  //   <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-800 to-pink-700 p-4">
  //     <h1 className="text-5xl font-bold text-white mb-10 text-center">
  //       Welcome to Social Media App ✨
  //     </h1>

  //     <div className="flex flex-col md:flex-row gap-6">
  //       <Button
  //         gradientDuoTone="purpleToPink"
  //         onClick={() => navigate("/login")}
  //         className="w-48"
  //       >
  //         Login
  //       </Button>

  //       <Button
  //         gradientDuoTone="pinkToPurple"
  //         onClick={() => navigate("/register")}
  //         className="w-48"
  //       >
  //         Register
  //       </Button>

  //       <Button
  //         outline={true}
  //         gradientDuoTone="purpleToPink"
  //         onClick={() => navigate("/profile")}
  //         className="w-48 text-white border-white"
  //       >
  //         Go to Profile
  //       </Button>

  //       <Button
  //         outline={true}
  //         gradientDuoTone="pinkToPurple"
  //         onClick={() => navigate("/post")}
  //         className="w-48 text-white border-white"
  //       >
  //         Go to Posts
  //       </Button>
  //     </div>
  //   </div>
  // );
}

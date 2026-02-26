import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { Card, Label, TextInput, Radio, Button } from "flowbite-react";
import { p } from "framer-motion/client";
import { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { LoginSchema } from "../../Schemas/AuthSchema";
import AppAlert from "../../components/AppAlert/AppAlert";
import { Circles } from "react-loader-spinner";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../Context/AuthContext";

export default function Login() {
  const [msg, setMsg] = useState();
  const [loading, setLoding] = useState(false);
  const navigate = useNavigate();
  const { setToken } = useContext(AuthContext);

  const { register, handleSubmit, formState } = useForm({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function sendLoginData(values) {
    setLoding(true);
    try {
      const { data } = await axios.post(
        "https://route-posts.routemisr.com/users/signin",
        values,
      );
      console.log(data);
      console.log(data.message);
      if (data.message === "signed in successfully") {
        setMsg(data.message);
        localStorage.setItem("token", data.data.token);
        setToken(data.data.token);
        navigate("/");
      }
    } catch (err) {
      console.log(err.response.data.errors);
      setMsg(err.response.data.errors);
    } finally {
      setLoding(false);
    }
  }

  return (
    <div className=" flex items-center justify-center p-4">
      <Card className="w-full max-w-md backdrop-blur-xl bg-white/10 border border-white/20 shadow-2xl rounded-3xl p-8 text-white">
        <h2 className="text-3xl font-bold text-center mb-8">
          Create Your Account
        </h2>

        <form
          onSubmit={handleSubmit(sendLoginData)}
          className="flex flex-col gap-3"
        >
          {/* Email */}
          <div>
            <Label htmlFor="email" value="Email" className="text-white">
              Your Email
            </Label>
            <TextInput
              {...register("email")}
              id="email"
              type="email"
              placeholder="name@flowbite.com"
              className="bg-white/20 border-white/30 text-white placeholder-white/60"
            />
          </div>

          {formState.errors.email && (
            <AppAlert
              color={"failure"}
              content={formState.errors.email.message}
            />
          )}

          {/* Password */}
          <div>
            <Label htmlFor="password" value="Password" className="text-white">
              Your Passwod
            </Label>
            <TextInput
              {...register("password")}
              id="password"
              type="text" // هنغيرها لباسورد
              placeholder="Your Passwod"
              className="bg-white/20 border-white/30 text-white placeholder-white/60"
            />
          </div>

          {formState.errors.password && (
            <AppAlert
              color={"failure"}
              content={formState.errors.password.message}
            />
          )}

          {/* Submit Button */}
          <Button
            type="submit"
            // gradientDuoTone="purpleToPink"
            className="mt-6 rounded-xl shadow-lg w-full"
          >
            {loading ? (
              <Circles
                height="30"
                width="30"
                color="grey"
                ariaLabel="circles-loading"
                wrapperStyle={{}}
                wrapperClass=""
                visible={true}
              />
            ) : (
              "Login"
            )}
          </Button>

          {msg && (
            <AppAlert
              color={msg === "signed in successfully" ? "success" : "failure"}
              content={msg}
            />
          )}
        </form>
      </Card>
    </div>
  );
}

import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { Card, Label, TextInput, Radio, Button } from "flowbite-react";
import { p } from "framer-motion/client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { RegisterationSchema } from "../../Schemas/AuthSchema";
import AppAlert from "../../components/AppAlert/AppAlert";
import { Circles } from "react-loader-spinner";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [msg, setMsg] = useState();
  const navigate = useNavigate();
  const [loading, setLoding] = useState(false);

  const { register, handleSubmit, formState } = useForm({
    resolver: zodResolver(RegisterationSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      dateOfBirth: "",
      gender: "",
    },
  });

  async function sendRehisterData(values) {
    setLoding(true);
    try {
      const { data } = await axios.post(
        "https://route-posts.routemisr.com/users/signup",
        values,
      );
      console.log(data.message);
      if (data.message === "account created") {
        setMsg(data.message);
        navigate("/login");
      }
    } catch (err) {
      console.log(err.response.data.errors);
      setMsg(err.response.data.errors);
    } finally {
      setLoding(false);
    }
  }

  return (
    <div className=" flex items-center justify-center  p-4">
      <Card className="w-full max-w-md backdrop-blur-xl bg-white/10 border border-white/20 shadow-2xl rounded-3xl p-8 text-white">
        <h2 className="text-3xl font-bold text-center mb-8">
          Create Your Account
        </h2>

        <form
          onSubmit={handleSubmit(sendRehisterData)}
          className="flex flex-col gap-3"
        >
          {/* Name */}
          <div>
            <Label htmlFor="name" value="Full Name" className="text-white">
              Your Name
            </Label>

            <TextInput
              {...register("name")}
              id="name"
              type="text"
              placeholder="Aya Mohamed....."
              className="bg-white/20 border-white/30 text-white placeholder-white/60"
            />
          </div>

          {formState.errors.name && (
            <AppAlert
              color={"failure"}
              content={formState.errors.name.message}
            />
          )}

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

          {/* rePassword */}
          <div>
            <Label
              htmlFor="rePassword"
              value="Confirm Password"
              className="text-white"
            >
              Your re-Password
            </Label>
            <TextInput
              {...register("rePassword")}
              id="rePassword"
              type="password"
              placeholder="Your re-Password"
              className="bg-white/20 border-white/30 text-white placeholder-white/60"
            />
          </div>

          {formState.errors.rePassword && (
            <AppAlert
              color={"failure"}
              content={formState.errors.rePassword.message}
            />
          )}

          {/* Date of Birth */}
          <div>
            <Label htmlFor="dob" value="Date of Birth" className="text-white">
              Your Date of Birth
            </Label>
            <TextInput
              id="dob"
              {...register("dateOfBirth")}
              type="date"
              placeholder="Your Date of Birth"
              className="bg-white/20 border-white/30 text-white"
            />
          </div>

          {formState.errors.dateOfBirth && (
            <AppAlert
              color={"failure"}
              content={formState.errors.dateOfBirth.message}
            />
          )}

          {/* Gender */}
          <div>
            <Label value="Gender" className="text-white mb-2 block" />
            <div className="flex gap-6">
              <div className="flex items-center gap-2">
                <Radio
                  id="male"
                  {...register("gender")}
                  value="male"
                  defaultChecked
                />
                <Label htmlFor="male" className="text-white">
                  Male
                </Label>
              </div>

              <div className="flex items-center gap-2">
                <Radio id="female" {...register("gender")} value="female" />
                <Label htmlFor="female" className="text-white">
                  Female
                </Label>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            gradientDuoTone="purpleToPink"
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
              "Create Account"
            )}
          </Button>

          {msg && (
            <AppAlert
              color={msg === "account created" ? "success" : "failure"}
              content={msg}
            />
          )}
        </form>
      </Card>
    </div>
  );
}

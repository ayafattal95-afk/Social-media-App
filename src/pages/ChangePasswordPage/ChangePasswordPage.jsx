import { Card, Label, TextInput, Button } from "flowbite-react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import AppAlert from "../../components/AppAlert/AppAlert";

// ✅ function dynamic headers
const getHeaders = () => ({
  headers: {
    token: localStorage.getItem("token"),
  },
});

export default function ChangePassword() {
  const { register, handleSubmit, watch } = useForm();
  const [msg, setMsg] = useState(null);
  const navigate = useNavigate();

  const newPassword = watch("newPassword");

  async function handleChangePassword(values) {
    try {
      const payload = {
        password: values.oldPassword, // كلمة السر القديمة
        newPassword: values.newPassword, // كلمة السر الجديدة
      };

      const { data } = await axios.patch(
        "https://route-posts.routemisr.com/users/change-password",
        payload,
        getHeaders(), // 🔹 استخدم headers ديناميكية
      );

      if (data.message === "Password changed successfully") {
        setMsg({ type: "success", text: data.message });

        // 🔐 logout بعد تغيير الباسورد
        localStorage.removeItem("token");

        setTimeout(() => {
          navigate("/login");
        }, 1500);
      }
    } catch (err) {
      setMsg({
        type: "failure",
        text: err.response?.data?.message || "Something went wrong",
      });
    }
  }

  return (
    <div className="flex items-center justify-center p-4">
      <Card className="w-full max-w-md p-8 rounded-3xl">
        <h2 className="text-2xl font-bold text-center mb-6">Change Password</h2>

        <form
          onSubmit={handleSubmit(handleChangePassword)}
          className="flex flex-col gap-4"
        >
          <div>
            <Label htmlFor="oldPassword" value="Old Password" />
            <TextInput
              {...register("oldPassword", { required: true })}
              type="password"
              placeholder="Enter old password"
            />
          </div>

          <div>
            <Label htmlFor="newPassword" value="New Password" />
            <TextInput
              {...register("newPassword", { required: true })}
              type="password"
              placeholder="Enter new password"
            />
          </div>

          <div>
            <Label htmlFor="confirmPassword" value="Confirm Password" />
            <TextInput
              {...register("confirmPassword", {
                required: true,
                validate: (value) =>
                  value === newPassword || "Passwords do not match",
              })}
              type="password"
              placeholder="Confirm new password"
            />
          </div>

          <Button type="submit" gradientDuoTone="purpleToPink">
            Change Password
          </Button>

          {msg && <AppAlert color={msg.type} content={msg.text} />}
        </form>
      </Card>
    </div>
  );
}

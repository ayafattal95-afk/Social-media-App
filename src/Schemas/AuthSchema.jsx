import z from "zod";

export const RegisterationSchema = z
  .object({
    name: z.string().min(3, "Min Chars Is 3").max(10, "Max Chars Is 10"),
    email: z.string().min(1, "Email Is Required").email("Email Is Not Vaild"),
    password: z
      .string()
      .min(1, "Password Is Required")
      .regex(
        /^(?=.*\d)(?=.*[A-Z])(?=.*[a-z])(?=.*[^\w\d\s:])([^\s]){8,16}$/,
        "Password Incalid",
      ),
    rePassword: z.string().min(1, "RePassword Is Required"),
    dateOfBirth: z
      .string()
      .refine(
        (value) => new Date(value) < new Date(),
        "Date Match Be In The Past",
      ),

    gender: z.enum(["male", "female"]),
  })
  .refine((values) => values.rePassword === values.password, {
    message: "RePassword Not Match Password",
    path: ["rePassword"],
  });

//   &&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&

export const LoginSchema = z.object({
  email: z.string().min(1, "Email Is Required").email("Email Is Not Vaild"),
  password: z
    .string()
    .min(1, "Password Is Required")
    .regex(
      /^(?=.*\d)(?=.*[A-Z])(?=.*[a-z])(?=.*[^\w\d\s:])([^\s]){8,16}$/,
      "Password Incalid",
    ),
});

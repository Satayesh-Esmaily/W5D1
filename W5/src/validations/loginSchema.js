import * as yup from "yup";

export const loginSchema = yup.object({
    email: yup
    .string()
    .required("Email is required")
    .email("PLZ enter a valid email"),

    password: yup
    .string()
    .required("password is required.")
    .min(8, "password must be at least 8 cha")

});
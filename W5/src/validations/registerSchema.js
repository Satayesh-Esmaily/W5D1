import * as yup from "yup";

export const registerSchema = yup.object({
    fullName: yup.string()
    .required("fullname is required"),

        email: yup
        .string()
        .required("Email is required")
        .email("PLZ enter a valid email"),
    
        password: yup
        .string()
        .required("password is required.")
        .min(8, "password must be at least 8 cha"),
        
        confirmPassword: yup
        .string()
        .required("confirm password is required")
        .oneOf([yup.ref("password")], "password do not match")

});
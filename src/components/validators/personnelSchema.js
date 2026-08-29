import * as yup from "yup";

const personnelSchema = yup.object({
  full_name: yup
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(60, "Name cannot exceed 60 characters")
    .required("Full name is required"),

  age: yup
    .number()
    .typeError("Age must be a number")
    .min(18, "Age must be at least 18")
    .max(60, "Age cannot exceed 60")
    .required("Age is required"),

  height: yup
    .number()
    .typeError("Height must be a number")
    .min(120, "Height must be between 120-230 cm")
    .max(230, "Height must be between 120-230 cm")
    .required("Height is required"),

  category: yup
    .string()
    .oneOf(["army", "airforce", "navy"], "Invalid category")
    .required("Category is required"),

  rank: yup
    .string()
    .oneOf(
      [
        "sepoy",
        "corporal",
        "sergeant",
        "lieutenant",
        "captain",
        "major",
        "colonel",
        "brigadier",
        "general",
      ],
      "Invalid rank"
    )
    .required("Rank is required"),

  unit: yup
    .string()
    .trim()
    .max(80, "Unit name cannot exceed 80 characters")
    .required("Unit is required"),

  join_date: yup.string().required("Join date is required"),

  status: yup
    .string()
    .oneOf(["active", "on_leave", "retired"], "Invalid status")
    .required("Status is required"),

  contact_number: yup
    .string()
    .trim()
    .matches(/^[0-9+\-\s]{7,15}$/, "Enter a valid contact number")
    .required("Contact number is required"),
});

export default personnelSchema;
import * as Yup from "yup";
import type { AttributeType } from "../interface/AttributeInterface";

export const loginValidationSchema = Yup.object().shape({
  mobile: Yup.string().required("Mobile number is required"),
  password: Yup.string().required("Password is required"),
});

export const createColorValidationSchema = Yup.object().shape({
  name_en: Yup.string().required("Name is required"),
  icon_id: Yup.string().required("icon is required"),
});

export const AttributeValidationSchema = Yup.object().shape({
  name: Yup.string().required("name is required"),
  type: Yup.mixed<AttributeType | "">()
    .oneOf(["", "TEXT", "BOOLEAN", "SINGLE_OPTION", "MULTIPLE_OPTION"])
    .required("type is required"),
  is_filter: Yup.boolean().required("type is required"),
  icon_id: Yup.number().required("icon is required"),
  category_ids: Yup.array()
    .of(Yup.number().required("category is required"))
    .min(1, "category is required")
    .required("category is required"),
  options: Yup.array(
    Yup.object().shape({
      name_en: Yup.string().required("name is required"),
    }),
  ),
});

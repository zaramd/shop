import * as Yup from "yup";

export const createColorValidationSchema = Yup.object().shape({
  name_en: Yup.string().required("Name is required"),
  icon_id: Yup.string().required("icon is required"),
});

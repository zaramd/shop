import PageTitle from "../../../components/pages/PageTitle";
import ColorsSquaresIcon from "../../../components/icons/ColorsSquaresIcon";
import MainCard from "../../../components/card/MainCard";
import { UndoIcon } from "../../../components/icons/UndoIcon";
import { Formik, Form } from "formik";
import { createColorValidationSchema } from "../../../services/schemas/ValidationSchema";
import { useNavigate, useParams } from "react-router";
import { LabeledInput } from "../../../components/formComponent/input/LabeledInput";
import Btn from "../../../components/formComponent/btn/Btn";
import AddSquareIcon from "../../../components/icons/AddSquareIcon";
import {
  useEditColor,
  useGetColor,
} from "../../../services/query/colors/ColorsQuery";
import { useQueryClient } from "@tanstack/react-query";
import { EmojiNormalIcon } from "../../../components/icons/EmojiNormalIcon";
import { UploadInput } from "../../../components/formComponent/input/UploadInput";

const EditColors = () => {
  const { id } = useParams<{ id: string }>();
  const colorId = Number(id);
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const { data: color, isLoading } = useGetColor(Number(colorId));
  const { mutate, isPending } = useEditColor();
  const colorImg = color?.media.icon;

  const handleSubmit = (values: {
    name_en: string;
    icon_id: string | number;
  }) => {
    mutate(
      {
        colorId,
        data: {
          name_fa: values.name_en,
          name_en: values.name_en,
          icon_id: Number(values.icon_id),
        },
      },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({
            queryKey: ["color", id],
          });
          queryClient.invalidateQueries({
            queryKey: ["colors"],
          });
          navigate("/products/colors");
        },
      },
    );
  };
  return (
    <section className="grid gap-5">
      <PageTitle
        icon={<ColorsSquaresIcon />}
        title="Edit colors"
        to="/products/colors"
        btnIcon={<UndoIcon />}
        btnTitle="return"
        isRetunBtn={true}
      />

      <MainCard>
        {/* TODo: impelement right loading */}
        {isLoading ? (
          <div>loading</div>
        ) : (
          <Formik
            initialValues={{
              name_en: color?.name_en ?? "",
              icon_id: color?.media.icon.id ?? "",
            }}
            validationSchema={createColorValidationSchema}
            onSubmit={(values) => handleSubmit(values)}
          >
            {({ errors, touched }) => (
              <Form className="grid w-full">
                <LabeledInput
                  title="name"
                  name="name_en"
                  placeHolder="For Example: red"
                  isRequired={true}
                  error={
                    errors.name_en && touched.name_en
                      ? errors.name_en
                      : undefined
                  }
                />
                <UploadInput
                  defaultFile={colorImg}
                  name="icon_id"
                  path="/colors"
                  btnIcon={<EmojiNormalIcon />}
                  btnTitle="select Icon"
                  error={
                    errors.icon_id && touched.icon_id
                      ? errors.icon_id
                      : undefined
                  }
                />
                <Btn
                  title="Save Color"
                  isLoading={isPending}
                  icon={<AddSquareIcon />}
                />
              </Form>
            )}
          </Formik>
        )}
      </MainCard>
    </section>
  );
};

export default EditColors;

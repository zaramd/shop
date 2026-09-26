import PageTitle from "../../../components/pages/PageTitle";
import ColorsSquaresIcon from "../../../components/icons/ColorsSquaresIcon";
import MainCard from "../../../components/card/MainCard";
import { UndoIcon } from "../../../components/icons/UndoIcon";
import { Formik, Form } from "formik";
import { createColorValidationSchema } from "../../../services/schemas/ValidationSchema";
import { useNavigate } from "react-router";
import { LabeledInput } from "../../../components/formComponent/input/LabeledInput";
import Btn from "../../../components/formComponent/btn/Btn";
import AddSquareIcon from "../../../components/icons/AddSquareIcon";
import { useCreateColor } from "../../../services/query/colors/ColorsQuery";
import { useQueryClient } from "@tanstack/react-query";
import { EmojiNormalIcon } from "../../../components/icons/EmojiNormalIcon";
import { UploadInput } from "../../../components/formComponent/input/UploadInput";

const CreateColors = () => {
  const { mutate, isPending } = useCreateColor();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const handleSubmit = (data: { name_en: string; icon_id: string }) => {
    mutate(
      {
        name_fa: data.name_en,
        name_en: data.name_en,
        icon_id: Number(data.icon_id),
      },
      {
        onSuccess: () => {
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
        title="Add colors"
        to="/products/colors"
        btnIcon={<UndoIcon />}
        btnTitle="return"
        isRetunBtn={true}
      />

      <MainCard>
        <Formik
          initialValues={{
            name_en: "",
            icon_id: "",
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
                  errors.name_en && touched.name_en ? errors.name_en : undefined
                }
              />
              <UploadInput
                name="icon_id"
                path="/colors"
                btnIcon={<EmojiNormalIcon />}
                btnTitle="select Icon"
                error={
                  errors.icon_id && touched.icon_id ? errors.icon_id : undefined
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
      </MainCard>
    </section>
  );
};

export default CreateColors;

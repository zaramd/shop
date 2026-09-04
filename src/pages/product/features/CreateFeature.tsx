import { useNavigate } from "react-router";
import { useCreateFeature } from "../../../services/query/features/FeaturesQuery";
import { useQueryClient } from "@tanstack/react-query";
import type { CreateFeatureInterface } from "../../../services/interface/FeatureInterface";
import PageTitle from "../../../components/pages/PageTitle";
import GhostIcon from "../../../components/icons/GhostIcon";
import { UndoIcon } from "../../../components/icons/UndoIcon";
import MainCard from "../../../components/card/MainCard";
import { Form, Formik } from "formik";
import { createFeatureValidationSchema } from "../../../services/schemas/ValidationSchema";
import { LabeledInput } from "../../../components/formComponent/LabeledInput";
import { UploadInput } from "../../../components/formComponent/UploadInput";
import { EmojiNormalIcon } from "../../../components/icons/EmojiNormalIcon";
import Btn from "../../../components/formComponent/btn/Btn";
import AddSquareIcon from "../../../components/icons/AddSquareIcon";

const CreateFeature = () => {
  const { mutate, isPending } = useCreateFeature();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const handleSubmit = (data: CreateFeatureInterface) => {
    mutate(
      data,
      {
        onSuccess: () => {
          queryClient.invalidateQueries({
            queryKey: ["features"],
          });
          navigate("/products/features");
        },
      },
    );
  };
  return (
    <section className="grid gap-5">
      <PageTitle
        icon={<GhostIcon />}
        title="Add General Attribute"
        to="/products/features"
        btnIcon={<UndoIcon />}
        btnTitle="return"
        isRetunBtn={true}
      />
      <MainCard>
        <Formik<CreateFeatureInterface>
          initialValues={{
            name: "",
            icon_id: 0,
          }}
          validationSchema={createFeatureValidationSchema}
          onSubmit={(values) => handleSubmit(values)}
        >
          {({ errors, touched }) => (
            <Form className="grid w-full">
              <LabeledInput
                title="name"
                name="name"
                placeHolder="For Example: red"
                isRequired={true}
                error={
                  errors.name && touched.name ? errors.name : undefined
                }
              />
              <UploadInput
                name="icon_id"
                path=""
                btnIcon={<EmojiNormalIcon />}
                btnTitle="select Icon"
                error={
                  errors.icon_id && touched.icon_id ? errors.icon_id : undefined
                }
              />

              <Btn
                title="Save Attribute"
                isLoading={isPending}
                icon={<AddSquareIcon />}
              />
            </Form>
          )}
        </Formik>
      </MainCard>
    </section>
  )
}

export default CreateFeature
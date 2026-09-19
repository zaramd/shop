import { Form, Formik } from "formik";
import MainCard from "../../../components/card/MainCard";
import ReceiptItemIcon from "../../../components/icons/ReceiptItemIcon";
import { UndoIcon } from "../../../components/icons/UndoIcon";
import PageTitle from "../../../components/pages/PageTitle";
import { AttributeValidationSchema } from "../../../services/schemas/ValidationSchema";
import { LabeledInput } from "../../../components/formComponent/input/LabeledInput";
import { EmojiNormalIcon } from "../../../components/icons/EmojiNormalIcon";
import Btn from "../../../components/formComponent/btn/Btn";
import AddSquareIcon from "../../../components/icons/AddSquareIcon";
import LabeledRadioInput from "../../../components/formComponent/input/LabeledRadioInput";
import type {
  AttributeType,
  CreateAttributeInterface,
} from "../../../services/interface/AttributeInterface";
import TypesCard from "../../../components/pages/attribute/TypesCard";
import { useCreateAttribute } from "../../../services/query/attributes/AttributesQuery";
import { useNavigate } from "react-router";
import { useQueryClient } from "@tanstack/react-query";
import LabeledCategoryMultiSelectboxInput from "../../../components/formComponent/input/LabeledCategoryMultiSelectboxInput";
import { UploadInput } from "../../../components/formComponent/input/UploadInput";

const CreateAttribute = () => {
  const { mutate, isPending } = useCreateAttribute();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const radioBtnItems: { title: string; value: AttributeType }[] = [
    {
      title: "Textual",
      value: "TEXT",
    },
    {
      title: "Batch selection",
      value: "MULTIPLE_OPTION",
    },
    {
      title: "Single choice",
      value: "SINGLE_OPTION",
    },
    {
      title: "Single mode",
      value: "BOOLEAN",
    },
  ];

  const handleSubmit = (data: CreateAttributeInterface) => {
    mutate(data, {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["attributes"],
        });
        navigate("/products/attributes");
      },
    });
  };

  return (
    <section className="grid gap-5">
      <PageTitle
        icon={<ReceiptItemIcon />}
        title="Add attribute"
        to="/products/attributes"
        btnIcon={<UndoIcon />}
        btnTitle="return"
        isRetunBtn={true}
      />

      <MainCard>
        <Formik<CreateAttributeInterface>
          initialValues={{
            name: "",
            type: "TEXT",
            is_filter: false,
            icon_id: 0,
            category_ids: [],
            options: [],
          }}
          validationSchema={AttributeValidationSchema}
          onSubmit={(values) => handleSubmit(values)}
        >
          {({ errors, touched, values }) => (
            <Form className="grid w-full">
              <LabeledInput
                title="Attribute Name"
                name="name"
                placeHolder="For Example: ram"
                isRequired={true}
                error={errors.name && touched.name ? errors.name : undefined}
                titleCustomClass="min-w-[156px]"
              />
              <LabeledCategoryMultiSelectboxInput
                title="category"
                name="category_ids"
                placeHolder="parent category"
                isRequired={true}
                error={
                  errors.category_ids && touched.category_ids
                    ? String(touched.category_ids)
                    : undefined
                }
                titleCustomClass="min-w-[156px]"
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
              <LabeledRadioInput
                title="Select data type"
                name="type"
                isRequired={true}
                data={radioBtnItems}
                error={errors.type && touched.type ? errors.type : undefined}
                titleCustomClass="min-w-[156px]"
              />
              {values["type"] && <TypesCard type={values["type"]} />}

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
  );
};

export default CreateAttribute;

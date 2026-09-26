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
import {
  useEditAttribute,
  useGetAttribute,
} from "../../../services/query/attributes/AttributesQuery";
import { useNavigate, useParams } from "react-router";
import { useQueryClient } from "@tanstack/react-query";
import LabeledCategoryMultiSelectboxInput from "../../../components/formComponent/input/LabeledCategoryMultiSelectboxInput";
import { UploadInput } from "../../../components/formComponent/input/UploadInput";

const EditAttribute = () => {
  const { id } = useParams();
  const attributeId = Number(id);
  const { data: attribute, isLoading } = useGetAttribute(attributeId);
  const { mutate, isPending } = useEditAttribute();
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
  const attributeImg = attribute?.media.icon;
  const categoryIds: number[] = attribute?.categories.length
    ? attribute?.categories.map((category) => category.id)
    : [];

  const handleSubmit = (data: CreateAttributeInterface) => {
    mutate(
      { attributeId, data },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({
            queryKey: ["attributes"],
          });
          queryClient.invalidateQueries({
            queryKey: ["attribute", attributeId],
          });
          navigate("/products/attributes");
        },
      },
    );
  };

  return (
    <section className="grid gap-5">
      <PageTitle
        icon={<ReceiptItemIcon />}
        title="Edit attribute"
        to="/products/attributes"
        btnIcon={<UndoIcon />}
        btnTitle="return"
        isRetunBtn={true}
      />

      <MainCard>
        {isLoading ? (
          <div>loading</div>
        ) : (
          <Formik<CreateAttributeInterface>
            initialValues={{
              name: attribute?.name ?? "",
              type: attribute?.type ?? "TEXT",
              is_filter: attribute?.is_filter ?? false,
              icon_id: attribute?.media.icon.id ?? 0,
              category_ids: categoryIds,
              options: attribute?.options ?? [],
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
                />
                <LabeledCategoryMultiSelectboxInput
                  title="category"
                  name="category_ids"
                  placeHolder="parent category"
                  isRequired={true}
                  defaultCategories={attribute?.categories ?? []}
                  error={
                    errors.category_ids && touched.category_ids
                      ? String(touched.category_ids)
                      : undefined
                  }
                />
                <UploadInput
                  defaultFile={attributeImg}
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
                <LabeledRadioInput
                  title="Select data type"
                  name="type"
                  isRequired={true}
                  data={radioBtnItems}
                  error={errors.type && touched.type ? errors.type : undefined}
                />
                {values["type"] && (
                  <TypesCard
                    type={values["type"]}
                    isFilter={attribute?.is_filter ?? false}
                    defaultOptions={attribute?.options}
                  />
                )}

                <Btn
                  title="Save Attribute"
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
export default EditAttribute;

import { useNavigate } from "react-router";
import { useCreateSaleTag } from "../../../services/query/saleTags/SaleTagsQuery";
import { useQueryClient } from "@tanstack/react-query";
import type { CreateSaleTagInterface } from "../../../services/interface/SaleTagInterface";
import PageTitle from "../../../components/pages/PageTitle";
import TagIcon from "../../../components/icons/TagIcon";
import { UndoIcon } from "../../../components/icons/UndoIcon";
import MainCard from "../../../components/card/MainCard";
import { Form, Formik } from "formik";
import { SaleTagValidationSchema } from "../../../services/schemas/ValidationSchema";
import { LabeledInput } from "../../../components/formComponent/LabeledInput";
import { UploadInput } from "../../../components/formComponent/UploadInput";
import { EmojiNormalIcon } from "../../../components/icons/EmojiNormalIcon";
import LabeledMultiSelectInput from "../../../components/formComponent/input/LabeledMultiSelectInput";
import LabeledTextAreaInput from "../../../components/formComponent/LabeledTextAreaInput";
import Btn from "../../../components/formComponent/btn/Btn";
import AddSquareIcon from "../../../components/icons/AddSquareIcon";

const CreateSaleTags = () => {
  const { mutate, isPending } = useCreateSaleTag();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const handleSubmit = (data: CreateSaleTagInterface) => {
    mutate(
      data,
      {
        onSuccess: () => {
          queryClient.invalidateQueries({
            queryKey: ["specialSales"],
          });
          navigate("/products/sale-tags");
        },
      },
    );
  };

  return (
    <section className="grid gap-5">
      <PageTitle
        icon={<TagIcon />}
        title="Add Sale Tag"
        to="/products/sale-tags"
        btnIcon={<UndoIcon />}
        btnTitle="return"
        isRetunBtn={true}
      />
      <MainCard>
        <Formik<CreateSaleTagInterface>
          initialValues={{
            name: "",
            icon_id: 0,
            slug: "",
            meta_title: "",
            meta_keywords: [],
            meta_description: "",
            canonical: "",
          }}
          validationSchema={SaleTagValidationSchema}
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
                path="/"
                btnIcon={<EmojiNormalIcon />}
                btnTitle="select Icon"
                error={
                  errors.icon_id && touched.icon_id ? errors.icon_id : undefined
                }
              />
              <LabeledInput
                title="sale tag's slug"
                name="slug"
                placeHolder="For Example: laptop"
                isRequired={true}
                error={errors.slug && touched.slug ? errors.slug : undefined}
                titleCustomClass="min-w-[156px]!"
              />
              <LabeledMultiSelectInput
                title=" Meta Kewords"
                name="meta_keywords"
                placeholder="For Example: laptop"
                isRequired={true}
                error={
                  errors.meta_keywords && touched.meta_keywords
                    ? String(errors.meta_keywords)
                    : undefined
                }
                titleCustomClass="min-w-[156px]!"
              />
              <LabeledInput
                title="canonical"
                name="canonical"
                placeHolder="For Example: laptop"
                isRequired={true}
                error={
                  errors.canonical && touched.canonical
                    ? errors.canonical
                    : undefined
                }
                titleCustomClass="min-w-[156px]!"
              />
              <LabeledInput
                title="Meta Title"
                name="meta_title"
                placeHolder="For Example: laptop"
                isRequired={true}
                error={
                  errors.meta_title && touched.meta_title
                    ? errors.meta_title
                    : undefined
                }
                titleCustomClass="min-w-[156px]!"
              />
              <LabeledTextAreaInput
                title="Meta Description"
                name="meta_description"
                placeHolder="For Example: laptop"
                isRequired={true}
                error={
                  errors.meta_description && touched.meta_description
                    ? errors.meta_description
                    : undefined
                }
                titleCustomClass="min-w-[156px]!"
              />
              <Btn
                title="Save Tag"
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

export default CreateSaleTags
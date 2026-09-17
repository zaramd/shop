import { useCreateBrand } from "../../../services/query/brands/BrandQuery";
import { useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router";
import type { CreateBrandInterface } from "../../../services/interface/BrandInterface";
import PageTitle from "../../../components/pages/PageTitle";
import BrandIcon from "../../../components/icons/BrandIcon";
import { UndoIcon } from "../../../components/icons/UndoIcon";
import MainCard from "../../../components/card/MainCard";
import { Form, Formik } from "formik";
import { BrandValidationSchema } from "../../../services/schemas/ValidationSchema";
import { LabeledInput } from "../../../components/formComponent/input/LabeledInput";
import { EmojiNormalIcon } from "../../../components/icons/EmojiNormalIcon";
import LabeledTextAreaInput from "../../../components/formComponent/input/LabeledTextAreaInput";
import LabeledMultiSelectInput from "../../../components/formComponent/input/LabeledMultiSelectInput";
import Btn from "../../../components/formComponent/btn/Btn";
import AddSquareIcon from "../../../components/icons/AddSquareIcon";
import LabeledCategoryMultiSelectboxInput from "../../../components/formComponent/input/LabeledCategoryMultiSelectboxInput";
import { UploadInput } from "../../../components/formComponent/input/UploadInput";

const CreateBrand = () => {
  const { mutate, isPending } = useCreateBrand();
  const QueryClient = useQueryClient();
  const Navigate = useNavigate();

  const handleSubmit = (data: CreateBrandInterface) => {
    mutate(
      {
        ...data,
        name_fa: data.name_en,
      },
      {
        onSuccess: () => {
          QueryClient.invalidateQueries({
            queryKey: ["brands"],
          });
          QueryClient.invalidateQueries({
            queryKey: ["dataBrand"],
          });
          Navigate("/products/brands");
        },
      },
    );
  };
  return (
    <section className="grid gap-5">
      <PageTitle
        icon={<BrandIcon />}
        title="Add Brand"
        to="/products/brands"
        btnIcon={<UndoIcon />}
        btnTitle="return"
        isRetunBtn={true}
      />

      <MainCard>
        <Formik<CreateBrandInterface>
          initialValues={{
            name_fa: "",
            name_en: "",
            slug: "",
            description: "",
            meta_title: "",
            meta_keywords: [],
            meta_description: "",
            canonical: "",
            logo_id: 0,
            category_ids: [],
          }}
          validationSchema={BrandValidationSchema}
          onSubmit={(values) => handleSubmit(values)}
        >
          {({ errors, touched }) => (
            <Form className="grid w-full">
              <LabeledInput
                title="Brand's Name"
                name="name_en"
                placeHolder="For Example: laptop"
                isRequired={true}
                error={
                  errors.name_en && touched.name_en ? errors.name_en : undefined
                }
                titleCustomClass="min-w-[175px]"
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
                titleCustomClass="min-w-[175px]"
              />
              <UploadInput
                name="logo_id"
                path=""
                btnIcon={<EmojiNormalIcon />}
                btnTitle="select Logo"
                error={
                  errors.logo_id && touched.logo_id ? errors.logo_id : undefined
                }
              />
              <LabeledTextAreaInput
                title="Brand's Description"
                name="description"
                placeHolder="For Example: laptop"
                isRequired={true}
                error={
                  errors.description && touched.description
                    ? errors.description
                    : undefined
                }
                titleCustomClass="min-w-[175px]!"
              />
              <LabeledInput
                title="brand's slug"
                name="slug"
                placeHolder="For Example: laptop"
                isRequired={true}
                error={errors.slug && touched.slug ? errors.slug : undefined}
                titleCustomClass="min-w-[175px]!"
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
                titleCustomClass="min-w-[175px]!"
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
                titleCustomClass="min-w-[175px]!"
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
                titleCustomClass="min-w-[175px]!"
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
                titleCustomClass="min-w-[175px]!"
              />
              <Btn
                title="Save Brand"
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

export default CreateBrand;

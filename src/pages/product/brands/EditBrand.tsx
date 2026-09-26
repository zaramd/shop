import { useNavigate, useParams } from "react-router";
import {
  useEditBrand,
  useGetBrand,
} from "../../../services/query/brands/BrandQuery";
import { useQueryClient } from "@tanstack/react-query";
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

const EditBrand = () => {
  const { id } = useParams();
  const brandId = Number(id);
  const { data: brand, isLoading } = useGetBrand(brandId);
  const { mutate, isPending } = useEditBrand();
  const QueryClient = useQueryClient();
  const Navigate = useNavigate();
  const categoryIds: number[] = brand?.categories.length
    ? brand?.categories.map((category) => category.id)
    : [];
  const brandImg = brand?.media.logo;

  const handleSubmit = (data: CreateBrandInterface) => {
    mutate(
      {
        brandId,
        data: {
          ...data,
          name_fa: data.name_en,
        },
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
        title="Edit Brand"
        to="/products/brands"
        btnIcon={<UndoIcon />}
        btnTitle="return"
        isRetunBtn={true}
      />

      <MainCard>
        {!brand && !isLoading && <div>item not found</div>}
        {isLoading && <div>loading</div>}
        {brand && !isLoading && (
          <Formik<CreateBrandInterface>
            initialValues={{
              name_fa: brand.name_fa ?? "",
              name_en: brand.name_en ?? "",
              slug: brand.slug ?? "",
              description: brand.description ?? "",
              meta_title: brand.meta_title ?? "",
              meta_keywords: brand.meta_keywords ?? [],
              meta_description: brand.meta_description ?? "",
              canonical: brand.meta_canonical ?? "",
              logo_id: brand.media.logo.id ?? 0,
              category_ids: categoryIds,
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
                    errors.name_en && touched.name_en
                      ? errors.name_en
                      : undefined
                  }
                  titleCustomClass="min-w-[175px]"
                />
                <LabeledCategoryMultiSelectboxInput
                  title="category"
                  name="category_ids"
                  placeHolder="parent category"
                  isRequired={true}
                  defaultCategories={brand?.categories ?? []}
                  error={
                    errors.category_ids && touched.category_ids
                      ? String(touched.category_ids)
                      : undefined
                  }
                  titleCustomClass="min-w-[175px]"
                />
                <UploadInput
                  defaultFile={brandImg}
                  name="logo_id"
                  path=""
                  btnIcon={<EmojiNormalIcon />}
                  btnTitle="select Logo"
                  error={
                    errors.logo_id && touched.logo_id
                      ? errors.logo_id
                      : undefined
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
                  defaultValue={brand?.meta_keywords}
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
        )}
      </MainCard>
    </section>
  );
};

export default EditBrand;

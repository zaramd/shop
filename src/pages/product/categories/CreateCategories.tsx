import PageTitle from "../../../components/pages/PageTitle";
import RowVerticalIcon from "../../../components/icons/RowVerticalIcon";
import { UndoIcon } from "../../../components/icons/UndoIcon";
import MainCard from "../../../components/card/MainCard";
import { Form, Formik } from "formik";
import type { CreateCategoryInterface } from "../../../services/interface/CategoryInterface";
import { CategoryValidationSchema } from "../../../services/schemas/ValidationSchema";
import { LabeledInput } from "../../../components/formComponent/input/LabeledInput";
import { EmojiNormalIcon } from "../../../components/icons/EmojiNormalIcon";
import GalleryAddIcon from "../../../components/icons/GalleryAddIcon";
import Btn from "../../../components/formComponent/btn/Btn";
import AddSquareIcon from "../../../components/icons/AddSquareIcon";
import LabeledToggleSwitchInput from "../../../components/formComponent/input/LabeledToggleSwitchInput";
import LabeledTextAreaInput from "../../../components/formComponent/input/LabeledTextAreaInput";
import LabeledMultiSelectInput from "../../../components/formComponent/input/LabeledMultiSelectInput";
import { useCreateCategory } from "../../../services/query/categories/CategoriesQuery";
import { useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router";
import LabeledCategorySelectboxInput from "../../../components/formComponent/input/LabeledCategorySelectboxInput";
import { UploadInput } from "../../../components/formComponent/input/UploadInput";

const CreateCategories = () => {
  const { mutate, isPending } = useCreateCategory();
  const QueryClient = useQueryClient();
  const Navigate = useNavigate();

  const handleSubmit = (data: CreateCategoryInterface) => {
    mutate(data, {
      onSuccess: () => {
        QueryClient.invalidateQueries({
          queryKey: ["categories"],
        });
        QueryClient.invalidateQueries({
          queryKey: ["dataCategory"],
        });
        Navigate("/products/categories");
      },
    });
  };

  return (
    <section className="grid gap-5">
      <PageTitle
        icon={<RowVerticalIcon />}
        title="Add Category"
        to="/products/categories"
        btnIcon={<UndoIcon />}
        btnTitle="return"
        isRetunBtn={true}
      />

      <MainCard>
        <Formik<CreateCategoryInterface>
          initialValues={{
            parent_id: "",
            name: "",
            slug: "",
            meta_title: "",
            meta_keywords: [],
            meta_description: "",
            canonical: "",
            status: "ACTIVE",
            icon_id: "",
            main_id: "",
          }}
          validationSchema={CategoryValidationSchema}
          onSubmit={(values) => handleSubmit(values)}
        >
          {({ errors, touched }) => (
            <Form className="grid w-full">
              <LabeledInput
                title="Category Name"
                name="name"
                placeHolder="For Example: laptop"
                isRequired={true}
                error={errors.name && touched.name ? errors.name : undefined}
                titleCustomClass="min-w-[156px]"
              />
              <LabeledCategorySelectboxInput
                title="parent"
                name="parent_id"
                placeHolder="parent category"
                isRequired={false}
                error={
                  errors.parent_id && touched.parent_id
                    ? String(errors.parent_id)
                    : undefined
                }
                titleCustomClass="min-w-[156px]"
              />
              <div className="flex gap-5">
                <UploadInput
                  name="icon_id"
                  path=""
                  btnIcon={<EmojiNormalIcon />}
                  btnTitle="select Icon"
                  error={
                    errors.icon_id && touched.icon_id
                      ? errors.icon_id
                      : undefined
                  }
                />
                <UploadInput
                  name="main_id"
                  path=""
                  btnIcon={<GalleryAddIcon />}
                  btnTitle="select photo"
                  error={
                    errors.icon_id && touched.icon_id
                      ? errors.icon_id
                      : undefined
                  }
                />
              </div>
              <LabeledToggleSwitchInput
                name="status"
                title="Show on site"
                isRequired={true}
                value={{ checked: "ACTIVE", unchecked: "INACTIVE" }}
                error={
                  errors.status && touched.status ? errors.status : undefined
                }
                titleCustomClass="min-w-[156px]!"
              />
              <LabeledInput
                title="category slug"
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
                title="Save Category"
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

export default CreateCategories;

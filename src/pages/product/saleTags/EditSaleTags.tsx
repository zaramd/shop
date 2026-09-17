import { useNavigate, useParams } from "react-router";
import {
  useEditSaleTag,
  useGetSaleTag,
} from "../../../services/query/saleTags/SaleTagsQuery";
import { useQueryClient } from "@tanstack/react-query";
import type { CreateSaleTagInterface } from "../../../services/interface/SaleTagInterface";
import PageTitle from "../../../components/pages/PageTitle";
import TagIcon from "../../../components/icons/TagIcon";
import { UndoIcon } from "../../../components/icons/UndoIcon";
import MainCard from "../../../components/card/MainCard";
import { Form, Formik } from "formik";
import { SaleTagValidationSchema } from "../../../services/schemas/ValidationSchema";
import { LabeledInput } from "../../../components/formComponent/input/LabeledInput";
import { EmojiNormalIcon } from "../../../components/icons/EmojiNormalIcon";
import LabeledMultiSelectInput from "../../../components/formComponent/input/LabeledMultiSelectInput";
import LabeledTextAreaInput from "../../../components/formComponent/input/LabeledTextAreaInput";
import Btn from "../../../components/formComponent/btn/Btn";
import AddSquareIcon from "../../../components/icons/AddSquareIcon";
import { UploadInput } from "../../../components/formComponent/input/UploadInput";

const EditSaleTags = () => {
  const { id } = useParams();
  const saleTagId = Number(id);
  const { data: saleTag, isLoading } = useGetSaleTag(saleTagId);
  const { mutate, isPending } = useEditSaleTag();
  const QueryClient = useQueryClient();
  const Navigate = useNavigate();
  const handleSubmit = (data: CreateSaleTagInterface) => {
    mutate(
      { saleTagId, data },
      {
        onSuccess: () => {
          QueryClient.invalidateQueries({
            queryKey: ["specialSales"],
          });
          Navigate("/products/sale-tags");
        },
      },
    );
  };

  return (
    <section className="grid gap-5">
      <PageTitle
        icon={<TagIcon />}
        title="Edit Sale Tag"
        to="/products/sale-tags"
        btnIcon={<UndoIcon />}
        btnTitle="return"
        isRetunBtn={true}
      />
      <MainCard>
        {!saleTag && !isLoading && <div>item not found</div>}
        {isLoading && <div>loading</div>}
        {saleTag && !isLoading && (
          <Formik<CreateSaleTagInterface>
            initialValues={{
              name: saleTag.name ?? "",
              slug: saleTag.slug ?? "",
              meta_title: saleTag.meta_title ?? "",
              meta_keywords: saleTag.meta_keywords ?? [],
              meta_description: saleTag.meta_description ?? "",
              canonical: saleTag.canonical ?? "",
              icon_id: saleTag.media.icon.id ?? "",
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
                  error={errors.name && touched.name ? errors.name : undefined}
                />
                <UploadInput
                  name="icon_id"
                  path="/"
                  btnIcon={<EmojiNormalIcon />}
                  btnTitle="select Icon"
                  error={
                    errors.icon_id && touched.icon_id
                      ? errors.icon_id
                      : undefined
                  }
                  defaultFile={saleTag?.media.icon}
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
                  defaultValue={saleTag?.meta_keywords}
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
        )}
      </MainCard>
    </section>
  );
};

export default EditSaleTags;

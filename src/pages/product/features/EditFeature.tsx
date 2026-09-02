import { useQueryClient } from '@tanstack/react-query';
import { useNavigate, useParams } from 'react-router';
import { useEditFeature, useGetFeature } from '../../../services/query/features/FeaturesQuery';
import type { CreateFeatureInterface } from '../../../services/interface/FeatureInterface';
import PageTitle from '../../../components/pages/PageTitle';
import GhostIcon from '../../../components/icons/GhostIcon';
import { UndoIcon } from '../../../components/icons/UndoIcon';
import MainCard from '../../../components/card/MainCard';
import { Form, Formik } from 'formik';
import { createFeatureValidationSchema } from '../../../services/schemas/ValidationSchema';
import { LabeledInput } from '../../../components/formComponent/LabeledInput';
import { UploadInput } from '../../../components/formComponent/UploadInput';
import { EmojiNormalIcon } from '../../../components/icons/EmojiNormalIcon';
import Btn from '../../../components/formComponent/btn/Btn';
import AddSquareIcon from '../../../components/icons/AddSquareIcon';

const EditFeature = () => {
  const { id } = useParams<{ id: string }>();
  const featureId = Number(id);
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const { data: feature, isLoading } = useGetFeature(Number(featureId));
  const { mutate, isPending } = useEditFeature();
  const featureImg = feature?.media.icon;
  const handleSubmit = (data: CreateFeatureInterface) => {
    mutate(
      {
        featureId,
        data,
      },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({
            queryKey: ["feature", id],
          });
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
        title="Edit General Attribute"
        to="/products/features"
        btnIcon={<UndoIcon />}
        btnTitle="return"
        isRetunBtn={true}
      />

      <MainCard>
        {/* TODo: impelement right loading */}
        {!feature && !isLoading && <div>item not found</div>}
        {isLoading && <div>loading</div>}
        {feature && !isLoading && (
          <Formik<CreateFeatureInterface>
            initialValues={{
              name: feature?.name ?? "",
              icon_id: feature?.media.icon.id ?? "",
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
                    errors.name && touched.name
                      ? errors.name
                      : undefined
                  }
                />
                <UploadInput
                  defaultFile={featureImg}
                  name="icon_id"
                  path="/"
                  btnIcon={<EmojiNormalIcon />}
                  btnTitle="select Icon"
                  error={
                    errors.icon_id && touched.icon_id
                      ? errors.icon_id
                      : undefined
                  }
                />
                <Btn
                  titel="Save Attribute"
                  isLoading={isPending}
                  icon={<AddSquareIcon />}
                />
              </Form>
            )}
          </Formik>
        )}
      </MainCard>
    </section>
  )
}

export default EditFeature
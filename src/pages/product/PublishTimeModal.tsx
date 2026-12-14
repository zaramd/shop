import { Form, Formik } from "formik";
import ActionBtn from "../../components/formComponent/btn/ActionBtn";
import Btn from "../../components/formComponent/btn/Btn";
import CancelBtn from "../../components/formComponent/btn/CancelBtn";
import GrayActionBtn from "../../components/formComponent/btn/GrayActionBtn";
import ModalLayout from "../../components/modal/ModalLayout";
import { CreatePublishAtValidationSchema } from "../../services/schemas/ValidationSchema";
import PublishTimeFields from "./PublishTimeFields";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../services/store";
import { setProductPageValues } from "../../services/store/product/ProductSlice";

interface PropsInterface {
  showPublishTimeModal: boolean;
  onClose: () => void;
}
export interface CreatePublishAtInterface {
  publish_time: string;
  publish_date: string;
}

const PublishTimeModal = ({
  showPublishTimeModal,
  onClose,
}: PropsInterface) => {
  const dispatch = useDispatch();
  const productState = useSelector((state: RootState) => state.product);
  const defaultValue = productState.productPageValues[9];
  const [defaultPublishDate, time] = defaultValue?.publish_at?.split(" ") ?? [];
  const defaultPublishTime = time?.slice(0, 5);

  const addPublishTime = (data: CreatePublishAtInterface) => {
    const publish_at = `${data.publish_date} ${data.publish_time}:00`;
    dispatch(
      setProductPageValues({
        step: 9,
        productPageValues: {
          isCompleted: defaultValue?.isCompleted ?? false,
          product_related_type: defaultValue?.product_related_type ?? "AUTO",
          relative_ids: defaultValue?.relative_ids ?? [],
          relatable: defaultValue?.relatable ?? false,
          blog_related_type: defaultValue?.blog_related_type ?? "AUTO",
          blog_ids: defaultValue?.blog_ids ?? [],
          blog_relatable: defaultValue?.blog_relatable ?? false,
          commentable: defaultValue?.commentable ?? false,
          comment_api: defaultValue?.comment_api ?? "",
          wishlistable: defaultValue?.wishlistable ?? false,
          in_stock_notificationable:
            defaultValue?.in_stock_notificationable ?? false,
          weight: defaultValue?.weight ?? "",
          shipping_type: defaultValue?.shipping_type ?? "MOTOR_DELIVERY",
          point_amount: defaultValue?.point_amount ?? "",
          meta_title: defaultValue?.meta_title ?? "",
          meta_description: defaultValue?.meta_description ?? "",
          meta_keywords: defaultValue?.meta_keywords ?? [],
          canonical: defaultValue?.canonical ?? "",
          status: defaultValue?.status ?? "DRAFT",
          publish_at: publish_at,
        },
      }),
    );
    onClose();
  };

  return (
    <ModalLayout
      isOpen={showPublishTimeModal}
      onClose={onClose}
      title="Schedule publication time"
      bg="bg-white"
    >
      {/* Form Part  */}
      <Formik<CreatePublishAtInterface>
        initialValues={{
          publish_time: defaultPublishTime ?? "",
          publish_date: defaultPublishDate ?? "",
        }}
        validationSchema={CreatePublishAtValidationSchema}
        onSubmit={(values) => addPublishTime(values)}
      >
        {() => (
          <Form className="w-125 grid gap-5">
            <PublishTimeFields />
            <div className="flex items-center justify-end gap-5">
              <Btn title="confirm" />
              <GrayActionBtn title="cancel" onclick={onClose} />
            </div>
          </Form>
        )}
      </Formik>
    </ModalLayout>
  );
};

export default PublishTimeModal;

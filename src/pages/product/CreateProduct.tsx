import { useDispatch, useSelector } from "react-redux";
import MainCard from "../../components/card/MainCard";
import BoxAddIcon from "../../components/icons/BoxAddIcon";
import { UndoIcon } from "../../components/icons/UndoIcon";
import PageTitle from "../../components/pages/PageTitle";
import ProductFormComponent from "../../components/pages/products/ProductFormComponent";
import { useBlocker } from "react-router";
import ConfirmModal from "../../components/modal/ConfirmModal";
import { useState } from "react";
import { hasCompletedValue, resetProductForm } from "../../services/store/product/ProductSlice";

const CreateProduct = () => {
  const dispatch = useDispatch();
  const hasUnsavedValue = useSelector(hasCompletedValue)
  const blocker = useBlocker(({ currentLocation, nextLocation }) => {
    setLeavePageModal(
      hasUnsavedValue && currentLocation.pathname !== nextLocation.pathname,
    );
    return (
      hasUnsavedValue && currentLocation.pathname !== nextLocation.pathname
    );
  });
  const [leavePageModal, setLeavePageModal] = useState<boolean>(false);

  const handleLeaveModal = () => {
    if (blocker.state == "blocked") {
      setLeavePageModal(false);
      dispatch(resetProductForm());
      blocker.proceed();
    }
  };

  return (
    <section className="grid gap-5">
      <PageTitle
        icon={<BoxAddIcon />}
        title="Add Product"
        to="/products"
        btnIcon={<UndoIcon />}
        btnTitle="return"
        isRetunBtn={true}
      />
      <div className="flex gap-5">
        <ProductFormComponent />
        <MainCard customClass="w-[194px]!"></MainCard>
      </div>
      {blocker.state == "blocked" && (
        <ConfirmModal
          modalIsOpen={leavePageModal}
          onCloseModal={() => {
            setLeavePageModal(false);
            blocker.reset();
          }}
          title="Are you sure to leave page?"
          onAction={() => handleLeaveModal()}
          isLoading={false}
          actionBtnTitle="yes, I'm sure"
        />
      )}
    </section>
  );
};

export default CreateProduct;

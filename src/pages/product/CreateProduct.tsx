import { useDispatch, useSelector } from "react-redux";
import MainCard from "../../components/card/MainCard";
import BoxAddIcon from "../../components/icons/BoxAddIcon";
import { UndoIcon } from "../../components/icons/UndoIcon";
import PageTitle from "../../components/pages/PageTitle";
import ProductFormComponent from "../../components/pages/products/ProductFormComponent";
import { useBlocker, useNavigate } from "react-router";
import ConfirmModal from "../../components/modal/ConfirmModal";
import { useEffect, useState } from "react";
import {
  getAllValueForPublish,
  hasCompletedValue,
  resetProductForm,
  setIsSubmitted,
  setSaveThisStep,
} from "../../services/store/product/ProductSlice";
import { Store } from "../../services/store";
import ActionBtn from "../../components/formComponent/btn/ActionBtn";
import EyeIcon from "../../components/icons/EyeIcon";
import DocumentTextIcon from "../../components/icons/DocumentTextIcon";
import CalendarTwoIcon from "../../components/icons/CalendarTwoIcon";
import ModalLayout from "../../components/modal/ModalLayout";
import ClipboardTick from "../../components/icons/ClipboardTick";
import TickCircleIcon from "../../components/icons/TickCircleIcon";
import { useCreateProduct } from "../../services/query/products/ProductsQuery";
import { useQueryClient } from "@tanstack/react-query";
import type { ProductValueForBackInterface } from "../../services/interface/ProductInterface";
import GrayActionBtn from "../../components/formComponent/btn/GrayActionBtn";
import PublishTimeModal from "./PublishTimeModal";

const CreateProduct = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const hasUnsavedValue = useSelector(hasCompletedValue);
  const blocker = useBlocker(({ currentLocation, nextLocation }) => {
    const { isSubmitted } = Store.getState().product;

    const showBlocker =
      hasUnsavedValue &&
      currentLocation.pathname !== nextLocation.pathname &&
      !isSubmitted;

    setLeavePageModal(showBlocker);
    return showBlocker;
  });
  const [leavePageModal, setLeavePageModal] = useState<boolean>(false);
  const [ShowDraftModalWarning, setShowDraftModalWarning] =
    useState<boolean>(false);
  const [showPublishTimeModal, setShowPublishTimeModal] =
    useState<boolean>(false);
  const queryClient = useQueryClient();
  const { mutate, isPending } = useCreateProduct();
  const allVAlue = useSelector(getAllValueForPublish);

  const handleLeaveModal = () => {
    if (blocker.state == "blocked") {
      setLeavePageModal(false);
      dispatch(resetProductForm());
      blocker.proceed();
    }
  };

  const openShowDraftWarning = () => {
    dispatch(setSaveThisStep(true));
    setShowDraftModalWarning(true);
  };
  const closeShowDraftWarning = () => {
    dispatch(setSaveThisStep(false));
    setShowDraftModalWarning(false);
  };
  const handleMoveDraft = () => {
    if (allVAlue) {
      const updated: ProductValueForBackInterface = {
        ...allVAlue,
        status: "DRAFT",
      };
      mutate(updated, {
        onSuccess: () => {
          dispatch(setIsSubmitted(true));
          setShowDraftModalWarning(false);
          queryClient.invalidateQueries({
            queryKey: ["products"],
          });
          navigate("/products");
        },
      });
    }
  };

  useEffect(() => {
    return () => {
      dispatch(setIsSubmitted(false));
      dispatch(resetProductForm());
    };
  }, [dispatch]);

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
        <MainCard customClass="w-[194px]! items-start!">
          <div className="flex flex-col content-start gap-4.25 w-full">
            <ActionBtn title="Preview" icon={<EyeIcon />} />
            <ActionBtn
              title="Move to draft"
              onclick={() => openShowDraftWarning()}
              icon={<DocumentTextIcon />}
            />
            <ActionBtn
              title="Set Publish Time"
              icon={<CalendarTwoIcon />}
              onclick={() => setShowPublishTimeModal(true)}
            />
          </div>
        </MainCard>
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
      {ShowDraftModalWarning && (
        <ModalLayout
          isOpen={ShowDraftModalWarning}
          onClose={() => closeShowDraftWarning()}
          bg="bg-white"
        >
          <div className="p-12.5 grid items-center justify-center gap-7.5">
            {/* Title Part  */}
            <div className="flex gap-2 items-center">
              <ClipboardTick />
              <span className="font-medium text-md leading-5.25 text-text-black">
                Should the product be saved as Draft?
              </span>
            </div>
            {/* Btn part  */}
            <div className="flex items-center justify-center gap-4">
              <ActionBtn
                title="Yes, let it be saved as Draft"
                icon={<TickCircleIcon />}
                onclick={() => handleMoveDraft()}
                isLoading={isPending}
                disabled={isPending}
              />
              <GrayActionBtn
                title="Re-examination"
                icon={<UndoIcon />}
                onclick={() => closeShowDraftWarning()}
              />
            </div>
          </div>
        </ModalLayout>
      )}
      {showPublishTimeModal && (
        <PublishTimeModal
          showPublishTimeModal={showPublishTimeModal}
          onClose={() => setShowPublishTimeModal(false)}
        />
      )}
    </section>
  );
};

export default CreateProduct;

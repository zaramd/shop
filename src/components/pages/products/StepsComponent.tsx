import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  saveCurrentStep,
  selectLastCompletedStep,
} from "../../../services/store/product/ProductSlice";
import type { RootState } from "../../../services/store";
import type { CreateProductSteps } from "../../../services/interface/ProductInterface";

const StepsComponent = () => {
  const steps: { step: CreateProductSteps; name: string }[] = [
    {
      step: 1,
      name: "category",
    },
    {
      step: 2,
      name: "Basic information",
    },
    {
      step: 3,
      name: "Attributes",
    },
    {
      step: 4,
      name: "general Attributes",
    },
    {
      step: 5,
      name: "color & Photo",
    },
    {
      step: 6,
      name: "Stock & Price",
    },
    {
      step: 7,
      name: "Description",
    },
    {
      step: 8,
      name: "sidebar",
    },
    {
      step: 9,
      name: "setting",
    },
  ];
  const dispatch = useDispatch();
  const productState = useSelector((state: RootState) => state.product);
  const savedStep = productState.currentStep;
  const lastCompletedStep = useSelector(selectLastCompletedStep);

  const onStepClick = (step: CreateProductSteps) => {
    if (step <= lastCompletedStep) {
      dispatch(saveCurrentStep(step));
    }
  };

  return (
    <div className="grid grid-cols-17 items-start justify-center w-full">
      {steps.map((step, index) => {
        const isCompleted = step.step <= lastCompletedStep;
        const isActive = step.step === savedStep;
        const isLast = index === steps.length - 1;

        return (
          <button
            key={index}
            type="button"
            onClick={() => onStepClick(step.step)}
            className={`col-span-2 flex flex-col items-start justify-start gap-2 relative ${isLast && "col-span-1!"}`}
          >
            {/* Circle PART */}
            <span
              className={`relative z-10 flex items-center justify-center w-6.5 h-6.5 rounded-full transition-all shrink-0 ${
                isCompleted || isActive ? "bg-primary-primary" : "bg-white"
              }`}
            >
              {isCompleted && <span className="text-white">✓</span>}
            </span>

            <span
              className={`text-sm text-left ${
                isActive
                  ? "font-bold text-text-black"
                  : isCompleted
                    ? "font-medium text-text-black"
                    : "text-gray-60"
              }`}
            >
              {step.name}
            </span>

            {!isLast && (
              <div
                className={`absolute w-full h-1 mx-2 transition-all top-3.25 translate-y-[-50%] z-0 ${
                  isCompleted ? "bg-primary-primary" : "bg-white"
                }`}
              />
            )}
          </button>
        );
      })}
    </div>
  );
};

export default StepsComponent;

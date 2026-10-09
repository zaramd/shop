import {
  Dialog,
  DialogPanel,
  DialogTitle,
  Transition,
  TransitionChild,
} from "@headlessui/react";
import { Fragment } from "react";

type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
  title?: string | null;
  children: React.ReactNode;
  bg?: string;
};

const ModalLayout = ({
  isOpen,
  onClose,
  title,
  children,
  bg = "bg-surface-inside",
}: ModalProps) => {
  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-10" onClose={onClose}>
        <TransitionChild
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/60" />
        </TransitionChild>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4 text-center">
            <TransitionChild
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <DialogPanel
                className={`relative w-full max-w-fit transform rounded-lg align-middle shadow-xl transition-all ${bg}`}
              >
                {title && (
                  <DialogTitle
                    as="h3"
                    className="text-lg font-medium leading-[100%] text-white bg-primary-light rounded-t-lg text-left p-5"
                  >
                    {title}
                  </DialogTitle>
                )}
                <button
                  onClick={onClose}
                  className="absolute top-0 translate-y-[-50%] right-3.75
               h-5 w-5 p-3.75 rounded-full 
               bg-surface-inside hover:bg-surface shadow-lg
               flex items-center justify-center
               border-primary z-40"
                >
                  <div className="min-w-0.5 h-4 bg-primary-dark rounded-3xl rotate-45 translate-x-[50%]"></div>
                  <div className="min-w-0.5 h-4 bg-primary-dark rounded-3xl -rotate-45 translate-x-[-50%]"></div>
                </button>
                <div className="p-6">{children}</div>
              </DialogPanel>
            </TransitionChild>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
};

export default ModalLayout;

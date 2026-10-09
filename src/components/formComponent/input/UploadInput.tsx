import { useState, type ReactNode } from "react";
import { Field, useFormikContext } from "formik";
import type { FileInterface } from "../../../services/interface/Interfaces";
import { SelectMediaModal } from "../../pages/media/SelectMediaModal";

interface PropsInterface {
  name: string;
  path: string;
  btnTitle: string;
  btnIcon: ReactNode;
  error?: string;
  defaultFile?: FileInterface;
  fileInputName?: string;
}

export const UploadInput = ({
  name,
  path,
  btnTitle,
  btnIcon,
  error,
  defaultFile,
  fileInputName,
}: PropsInterface) => {
  const [media, setMedia] = useState<FileInterface | null>(defaultFile ?? null);
  const { setFieldValue } = useFormikContext();
  const [modalIsOpen, setModalIsOpen] = useState<boolean>(false);

  const handleFileChange = async (file: FileInterface) => {
    setMedia(file);
    setFieldValue(name, file?.id);
    if (fileInputName) setFieldValue(fileInputName, file);
    setModalIsOpen(false);
  };

  return (
    <div className="flex gap-10 mb-0.5">
      <div>
        <button
          className={`relative flex flex-col gap-3 items-center justify-center px-4 py-5 border border-primary-primary bg-primary-primary text-white rounded-lg transition-all hover:bg-primary-dark disabled:cursor-not-allowed ${!!error && "border-red"}`}
          type="button"
          onClick={() => setModalIsOpen(true)}
        >
          {btnIcon}
          <span className="font-medium leading-5.25 text-sm">{btnTitle}</span>
        </button>
        <div className="min-h-6">
          <span className="text-red">{!!error && error}</span>
        </div>
      </div>

      {!!media && (
        <img
          className="w-24.25 h-24.25 border-2 border-primary-dark rounded-lg"
          src={media.file}
        />
      )}
      {modalIsOpen && (
        <SelectMediaModal
          modalIsOpen={modalIsOpen}
          setModalIsOpen={setModalIsOpen}
          handelSelectMedia={(file) => handleFileChange(file)}
        />
      )}
    </div>
  );
};

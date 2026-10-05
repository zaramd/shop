import { useState } from "react";
import { LabeledInput } from "../../../formComponent/input/LabeledInput";
import { useFormikContext } from "formik";
import {
  type SidebarSource,
  type InsourceSidebarInterface,
  type OutsourceSidebarInterface,
} from "../../../../services/interface/ProductInterface";
import ImportIcon from "../../../icons/ImportIcon";
import type { FileInterface } from "../../../../services/interface/Interfaces";
import { SelectMediaModal } from "../../media/SelectMediaModal";

const AddVideoFields = () => {
  const { values, errors, touched, setFieldValue } = useFormikContext<
    InsourceSidebarInterface & OutsourceSidebarInterface
  >();
  const [modalIsOpen, setModalIsOpen] = useState<boolean>(false);
  const [imageSource, setImageSource] = useState<SidebarSource | null>(null);

  const handleFileChange = async (file: FileInterface) => {
    if (imageSource == "INSOURCE") {
      setFieldValue("source", "INSOURCE");
      setFieldValue("file", file);
      setFieldValue("link", "");
      setFieldValue("poster_id", null);
      setFieldValue("poster", null);
    }
    if (imageSource == "OUTSOURCE") {
      setFieldValue("source", "OUTSOURCE");
      setFieldValue("file", null);
      setFieldValue("poster_id", file.id);
      setFieldValue("poster", file);
    }
    setModalIsOpen(false);
  };

  return (
    <>
      <div className="grid grid-cols-2 items-center gap-2.5">
        <LabeledInput
          name="link"
          title="Link"
          placeHolder="Enter Link"
          isRequired={true}
          bg="bg-surface-inside"
          error={!!errors.link && !!touched.link ? errors.link : undefined}
        />
        <div className="flex gap-10 mb-0.5">
          <div>
            <button
              className={`relative flex gap-1.5 items-center justify-center px-4 py-3.75 border border-primary-primary bg-primary-primary text-white rounded-lg transition-all
                 hover:bg-primary-dark disabled:cursor-not-allowed ${!!errors.poster_id && !!touched.poster_id && "border-red"}`}
              type="button"
              onClick={() => {
                setImageSource("OUTSOURCE");
                setModalIsOpen(true);
              }}
            >
              <ImportIcon />
              <span className="font-medium leading-5.25 text-sm">
                Cover Image
              </span>
            </button>
            <div className="min-h-6">
              <span className="text-red">
                {!!errors.poster_id && !!touched.poster_id
                  ? errors.poster_id
                  : undefined}
              </span>
            </div>
          </div>

          {!!values.poster && (
            <img
              className="w-24.25 h-24.25 border-2 border-primary-dark rounded-lg"
              src={values.poster.file}
            />
          )}
        </div>
      </div>
      <div className="flex gap-10 mb-0.5">
        <div>
          <button
            className={`relative flex gap-1.5 items-center justify-center px-4 py-3.75 
                border border-primary-primary bg-primary-primary text-white rounded-lg transition-all
                 hover:bg-primary-dark disabled:cursor-not-allowed ${!!errors.file && !!touched.file && "border-red"}`}
            type="button"
            onClick={() => {
              setImageSource("INSOURCE");
              setModalIsOpen(true);
            }}
          >
            <ImportIcon />
            <span className="font-medium leading-5.25 text-sm">
              Import from bank media
            </span>
          </button>
          <div className="min-h-6">
            <span className="text-red">
              {!!errors.file && !!touched.file ? errors.file : undefined}
            </span>
          </div>
        </div>

        {!!values.file && (
          <img
            className="w-24.25 h-24.25 border-2 border-primary-dark rounded-lg"
            src={values.file.file}
          />
        )}
      </div>
      {modalIsOpen && (
        <SelectMediaModal
          modalIsOpen={modalIsOpen}
          setModalIsOpen={setModalIsOpen}
          handelSelectMedia={(file) => handleFileChange(file)}
        />
      )}
    </>
  );
};

export default AddVideoFields;

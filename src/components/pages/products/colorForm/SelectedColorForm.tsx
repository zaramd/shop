import { getIn, useField, useFormikContext } from "formik";
import type { ColorItemInterface } from "../../../../services/interface/ProductInterface";
import ActionBtn from "../../../formComponent/btn/ActionBtn";
import ImportIcon from "../../../icons/ImportIcon";
import { useState } from "react";
import { SelectMediaModal } from "../../media/SelectMediaModal";
import type { FileInterface } from "../../../../services/interface/Interfaces";
import TrashIcon from "../../../icons/TrashIcon";
import EyeIcon from "../../../icons/EyeIcon";
import ShowColorImageModal from "./ShowColorImageModal";
import GrayActionBtn from "../../../formComponent/btn/GrayActionBtn";

const SelectedColorForm = () => {
  const [field, meta, helpers] = useField("items");
  const [gallery_ids, , gallery_ids_helpers] = useField("gallery_ids");
  const { errors } = useFormikContext();

  const addedColors: ColorItemInterface[] = field.value ?? [];
  const galleries: FileInterface[] = gallery_ids.value ?? [];
  const [uploadModalIsOpen, setUploadModalIsOpen] = useState<boolean>(false);
  const [selectedColor, setSelectedColor] = useState<ColorItemInterface | null>(
    null,
  );
  const [imageModalIsOpen, setImageModalIsOpen] = useState<boolean>(false);
  const [imageFile, setImageFile] = useState<FileInterface | null>(null);

  const openUploadModal = (addedColor: ColorItemInterface | null) => {
    if (addedColor) setSelectedColor(addedColor);
    setUploadModalIsOpen(true);
  };
  const handleAddMedia = (file: FileInterface) => {
    if (!selectedColor) {
      gallery_ids_helpers.setValue([...galleries, file]);
      setUploadModalIsOpen(false);
      return;
    }
    const updated = addedColors.map((color) => {
      if (color.color_id === selectedColor?.color_id) {
        return {
          ...color,
          main_id: file.id,
          main: file,
        };
      }
      return color;
    });
    helpers.setValue(updated);
    setSelectedColor(null);
    setUploadModalIsOpen(false);
  };
  const showImage = (media: FileInterface) => {
    setImageFile(media);
    setImageModalIsOpen(true);
  };
  const closeImageModal = () => {
    setImageModalIsOpen(false);
    setSelectedColor(null);
  };
  const deleteImage = (addedColor: ColorItemInterface) => {
    const updated = addedColors.map((color) => {
      if (color.color_id === addedColor?.color_id) {
        return {
          ...color,
          main_id: null,
          main: null,
        };
      }
      return color;
    });
    helpers.setValue(updated);
  };
  const setIsMain = (addedColor: ColorItemInterface) => {
    const updated = addedColors.map((color) => {
      if (color.color_id === addedColor?.color_id) {
        return {
          ...color,
          is_main: true,
        };
      }
      return {
        ...color,
        is_main: false,
      };
    });
    helpers.setValue(updated);
  };
  const deleteImageFromGallery = (media: FileInterface) => {
    gallery_ids_helpers.setValue(
      galleries.filter((gallery) => gallery.id !== media.id),
    );
  };
  return (
    <div className="flex-1 flex flex-col content-start items-start gap-5 bg-white rounded-lg p-5">
      <div className="flex-1 w-full flex flex-col">
        {addedColors.map((addedColor, index) => {
          const error = getIn(errors, `items[${index}].main_id`);
          return (
            <div key={addedColor.color.id}>
              <div className="flex items-center justify-between">
                <div className="flex items-center justify-center gap-2.5">
                  <img
                    src={addedColor.color.media.icon.file}
                    className="w-8 h-8 border-2 rounded-lg border-main-secondary"
                  />
                  {!addedColor.main_id && (
                    <ActionBtn
                      title="Upload Image"
                      icon={<ImportIcon />}
                      onclick={() => openUploadModal(addedColor)}
                    />
                  )}
                  {!!addedColor.main_id && (
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-medium text-md leading-6 text-text-black">
                        {addedColor.main.name} #{addedColor.color.name_en}
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          className="text-primary-primary transition-colors hover:text-primary-dark"
                          onClick={() => showImage(addedColor.main)}
                        >
                          <EyeIcon />
                        </button>
                        <button
                          type="button"
                          className="text-red transition-colors hover:text-red-hover"
                          onClick={() => deleteImage(addedColor)}
                        >
                          <TrashIcon />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
                <div className="flex flex-col items-center justify-center content-center">
                  <input
                    type="radio"
                    name="is_main"
                    onChange={() => setIsMain(addedColor)}
                    checked={addedColor.is_main}
                    className="appearance-none border-[1.75px] border-primary-primary rounded-full accent-primary-light w-4.5 h-4.5 checked:border-primary-primary
                              relative checked:before:content-[''] checked:before:absolute checked:before:top-1/2 checked:before:left-1/2 
                              checked:before:-translate-x-1/2 checked:before:-translate-y-1/2 checked:before:w-2.75
                              checked:before:h-2.75 checked:before:bg-primary-primary checked:before:rounded-full"
                  />
                  <div className="w-17.5 h-5">
                    {addedColor.is_main && (
                      <span className="font-normal text-sm leading-4.5 text-primary-dark">
                        Main Image
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <div className="min-h-6 text-left">
                <span className="text-red text-sm">
                  {!!error && meta.touched && error}
                </span>
              </div>
            </div>
          );
        })}
      </div>
      <div className="flex flex-col gap-2.5 ">
        {galleries.map((gallery: FileInterface) => (
          <div
            key={gallery.id}
            className="flex items-center gap-5 justify-between"
          >
            <span className="font-medium text-md leading-6 text-text-black">
              {gallery.name}
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                className="text-primary-primary transition-colors hover:text-primary-dark"
                onClick={() => showImage(gallery)}
              >
                <EyeIcon />
              </button>
              <button
                type="button"
                className="text-red transition-colors hover:text-red-hover"
                onClick={() => deleteImageFromGallery(gallery)}
              >
                <TrashIcon />
              </button>
            </div>
          </div>
        ))}
      </div>
      <GrayActionBtn
        title="Other Image"
        icon={<ImportIcon />}
        onclick={() => openUploadModal(null)}
      />

      {uploadModalIsOpen && (
        <SelectMediaModal
          modalIsOpen={uploadModalIsOpen}
          setModalIsOpen={setUploadModalIsOpen}
          handelSelectMedia={(file) => handleAddMedia(file)}
        />
      )}
      {imageModalIsOpen && (
        <ShowColorImageModal
          media={imageFile}
          modalIsOpen={imageModalIsOpen}
          onCloseModal={() => closeImageModal()}
        />
      )}
    </div>
  );
};

export default SelectedColorForm;

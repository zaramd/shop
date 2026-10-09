import React, {
  useRef,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";
import ModalLayout from "../../modal/ModalLayout";
import PageTitle from "../PageTitle";
import { VideoPlayIcon } from "../../icons/VideoPlayIcon";
import MainCard from "../../card/MainCard";
import { FolderIcon } from "../../icons/FolderIcon";
import { useFolderLists } from "../../../services/query/media/FolderQuery";
import { UndoIcon } from "../../icons/UndoIcon";
import AddSquareIcon from "../../icons/AddSquareIcon";
import { useUploadFile } from "../../../services/query/media/FileQuery";
import { useQueryClient } from "@tanstack/react-query";
import SpinIcon from "../../icons/SpinIcon";
import type { FileInterface } from "../../../services/interface/Interfaces";

interface PropsInterface {
  modalIsOpen: boolean;
  setModalIsOpen: Dispatch<SetStateAction<boolean>>;
  handelSelectMedia: (file: FileInterface) => void;
}

export const SelectMediaModal = ({
  modalIsOpen,
  setModalIsOpen,
  handelSelectMedia,
}: PropsInterface) => {
  const queryClient = useQueryClient();
  const { mutate, isPending } = useUploadFile();
  const [path, setPath] = useState<string>("/");
  const [oldPathes, setOldPathes] = useState<string[]>([]);
  const { data, isLoading } = useFolderLists({ path: path });
  const uploadInputRef = useRef<HTMLInputElement>(null);
  const folders = data?.folders ? data.folders : [];
  const files = data?.files ? data.files : [];
  const VIDEO_EXTENSIONS = ["mp4", "webm", "ogg", "mov", "m4v"];

  const getFolder = (newFolderPath: string) => {
    setOldPathes((prevState) => [...prevState, path]);
    setPath(newFolderPath);
  };

  const handelReturn = () => {
    const lastItem = oldPathes.slice(-1)[0];
    setPath(lastItem ?? "/");
    setOldPathes((prevState) =>
      prevState.filter((value) => value !== lastItem),
    );
  };

  const handleButtonClick = () => {
    //TODo:: open modal and show precent of upload der dann from modal handle onclick on input
    uploadInputRef.current?.click();
  };
  const addMedia = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileForUpload = e.target.files?.[0];
    if (!fileForUpload) return;

    mutate(
      {
        file: fileForUpload,
        path: path,
      },
      {
        onSuccess: (data) => {
          queryClient.invalidateQueries({
            queryKey: ["folders", path],
          });
        },
      },
    );
  };

  return (
    <ModalLayout
      isOpen={modalIsOpen}
      onClose={() => setModalIsOpen(false)}
      title={null}
    >
      <div className="grid gap-5">
        <div className="grid gap-5 bg-white rounded-lg p-5 text-left">
          <PageTitle icon={<VideoPlayIcon />} title="media" />
          <div className="flex gap-5 items-center justify-end">
            {/* Add Media Btn  */}
            <input
              type="file"
              ref={uploadInputRef}
              onChange={addMedia}
              className="hidden"
            />
            <button
              className="flex gap-1 bg-primary-primary text-white p-2.5 rounded-sm transition-all hover:bg-primary-light "
              onClick={() => handleButtonClick()}
              disabled={isPending}
            >
              {isPending ? <SpinIcon /> : <AddSquareIcon />}
              <span>Add media</span>
            </button>
            {/* Return Btn */}

            <button
              className="flex gap-1 bg-gray-95 p-2.5 rounded-sm text-text-black transition-all hover:bg-primary-light hover:text-white"
              onClick={() => handelReturn()}
              disabled={!oldPathes.length}
            >
              <UndoIcon />
              <span>return</span>
            </button>
          </div>
          <MainCard customClass="flex flex-wrap items-start justify-start content-start gap-5 !w-[1360px] h-[60vh] overflow-scroll hide-scrollbar">
            {isLoading && (
              <div className="w-full h-full flex items-center justify-center">
                loading...
              </div>
            )}
            {!isLoading && !data && <div>no data</div>}
            {!isLoading &&
              folders.map((folder, index) => (
                <button
                  key={index}
                  className="relative bg-white rounded-md p-5"
                  onDoubleClick={() => getFolder(folder)}
                >
                  <span className="absolute top-[50%] left-[50%] translate-x-[-50%] z-10 font-medium text-[22px] leading-[140%] text-white">
                    {folder}
                  </span>
                  <FolderIcon />
                </button>
              ))}
            {!isLoading &&
              files.map((file, index) => {
                const isVideo = VIDEO_EXTENSIONS.includes(file.extension);
                return (
                  <button
                    key={index}
                    className="relative flex items-center justify-center bg-white rounded-md p-5"
                    onDoubleClick={() => handelSelectMedia(file)}
                  >
                    {isVideo ? (
                      <>
                        <video
                          src={`${file.file}#t=0.1`}
                          preload="metadata"
                          muted
                          playsInline
                          className="w-41 h-30 object-contain"
                        />
                        <span className="pointer-events-none absolute top-[50%] left-[50%] translate-y-[-50%] translate-x-[-50%] flex h-7 w-7 items-center justify-center rounded-full bg-gray-60/60 text-xs text-white">
                          ▶
                        </span>
                      </>
                    ) : (
                      <img className="w-41 h-30" src={file.file} />
                    )}
                  </button>
                );
              })}
          </MainCard>
        </div>
      </div>
    </ModalLayout>
  );
};

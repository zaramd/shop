import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";
import styles from "./TextEditor.module.css";
import { useField } from "formik";
interface PropsInterface {
  name: string;
}

const TextEditor = ({ name }: PropsInterface) => {
  const [field, meta, helpers] = useField(name);
  const defaultValue = field.value ?? "";

  const handleOnChange = (data: string) => {
    helpers.setValue(data);
  };
  return (
    <div>
      <div className="bg-white">
        <ReactQuill
          theme="snow"
          className={styles.editorWrapper}
          value={defaultValue}
          onChange={handleOnChange}
        />
      </div>
      <div className="min-h-6 text-left">
        <span className="text-red">{!!meta.error && meta.error}</span>
      </div>
    </div>
  );
};

export default TextEditor;

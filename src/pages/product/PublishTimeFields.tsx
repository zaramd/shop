import { useFormikContext } from "formik";
import type { CreatePublishAtInterface } from "./PublishTimeModal";

const PublishTimeFields = () => {
  const { values, errors, setFieldValue } =
    useFormikContext<CreatePublishAtInterface>();

  const handleTimeChange = (value: string) => {
    setFieldValue("publish_time", value);
  };

  const handelDateChange = (value: string) => {
    setFieldValue("publish_date", value);
  };

  return (
    <>
      {/* Time input  */}
      <div className="flex gap-5 items-center">
        <label className="font-medium text-md leading-[100%] text-text-black">
          Time:
        </label>
        <input
          type="time"
          value={values.publish_time}
          onChange={(e) => handleTimeChange(e.target.value)}
          className="w-full p-2.5 rounded-md bg-surface-inside"
        />
      </div>
      {/* Date input  */}
      <div className="flex gap-5 items-center">
        <label className="font-medium text-md leading-[100%] text-text-black">
          Date:
        </label>
        <input
          type="date"
          value={values.publish_date}
          onChange={(e) => handelDateChange(e.target.value)}
          className="w-full p-2.5 rounded-md bg-surface-inside"
        />
      </div>
      <div className="min-h-6 text-left">
        <span className="text-red text-sm">
          {!!errors.publish_date && errors.publish_date}
        </span>
      </div>
    </>
  );
};

export default PublishTimeFields;

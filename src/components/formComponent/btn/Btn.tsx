import SpinIcon from "../../icons/SpinIcon";

const Btn = ({ titel, isLoading }: { titel: string; isLoading: boolean }) => {
  return (
    <button
      type="submit"
      className="rounded-sm p-2.5 bg-primary-primary hover:bg-primary-dark disabled:bg-primary-light disabled:cursor-not-allowed flex justify-center items-center gap-2.5"
      disabled={isLoading}
    >
      {isLoading && <SpinIcon />}
      <span className="font-medium text-md leading-6 text-white">{titel}</span>
    </button>
  );
};

export default Btn;

import clsx from "clsx";

const ColorButton2 = ({ isPrimary }) => {
  return (
    <button
      className={clsx(
        "text-white px-4 py-2 rounded transition-colors",
        isPrimary
          ? "bg-blue-400 hover:bg-blue-500"
          : "bg-gray-400 hover:bg-gray-500"
      )}
    >
      {isPrimary ? "Primary" : "Secondary"}
    </button>
  );
};

export default ColorButton2;

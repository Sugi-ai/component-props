export const Button = ({ height, color, backgroundColor, isActive, title }) => {
  return (
    <button
      className={
        "rounded-md bg-[#f3f4f6] py-2 px-4" +
        `${isActive ? "bg-[#3c82f6]" : "bg-[#f3f4f6]"}`
      }
      style={{
        backgroundColor: backgroundColor,
        height: height,
        color: color,
      }}
    >
      {title}
    </button>
  );
};

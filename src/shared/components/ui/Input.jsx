function Input({
  className = "",
  ...props
}) {
  return (
    <input
      className={`
        w-full
        rounded-lg
        border
        border-gray-300
        px-4
        py-2
        outline-none
        transition-colors
        focus:border-blue-500
        ${className}
      `}
      {...props}
    />
  );
}

export default Input;
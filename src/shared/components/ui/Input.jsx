function Input({
  label,
  className = "",
  ...props
}) {
  return (
    <div className="space-y-1.5">
      {label && (
        <label className="block text-sm font-medium text-text-secondary">
          {label}
        </label>
      )}
      <input
        className={`
          w-full
          rounded-lg
          border border-border
          bg-input
          px-4 py-2.5
          text-sm text-text
          placeholder:text-text-muted
          outline-none
          transition-all duration-200
          focus:border-primary
          focus:ring-2 focus:ring-primary-muted
          ${className}
        `}
        {...props}
      />
    </div>
  );
}

export default Input;
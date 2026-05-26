function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}) {
  const variants = {
    primary:
      "bg-primary text-white hover:bg-primary-hover shadow-subtle",
    secondary:
      "bg-button-secondary text-text-secondary hover:bg-button-secondary-hover border border-border",
    danger:
      "bg-danger text-white hover:bg-danger-hover",
    ghost:
      "bg-transparent text-text-secondary hover:bg-surface-hover hover:text-text",
  };

  return (
    <button
      className={`
        inline-flex items-center justify-center gap-2
        rounded-lg
        px-4 py-2.5
        text-sm font-semibold
        cursor-pointer
        transition-all duration-200
        disabled:cursor-not-allowed
        disabled:opacity-40
        ${variants[variant] || variants.primary}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;
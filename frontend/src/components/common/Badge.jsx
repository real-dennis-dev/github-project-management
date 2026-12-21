// Badge.jsx
export const Badge = ({
  children,
  variant = "primary",
  size = "md",
  className = "",
}) => {
  const variants = {
    primary: "bg-primary-500 text-brand-black",
    secondary: "bg-secondary-500 text-brand-black",
    success: "bg-success text-brand-black",
    warning: "bg-warning text-brand-black",
    error: "bg-error text-white",
    info: "bg-info text-white",
    neutral: "bg-neutral-200 text-neutral-700",
  };

  const sizes = {
    sm: "px-2 py-0.5 text-xs",
    md: "px-2.5 py-1 text-sm",
    lg: "px-3 py-1.5 text-base",
  };

  return (
    <span
      className={`
      inline-flex items-center rounded-full font-medium
      ${variants[variant]}
      ${sizes[size]}
      ${className}
    `}
    >
      {children}
    </span>
  );
};

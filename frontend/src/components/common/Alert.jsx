// Alert.jsx
import { Info, CheckCircle2, AlertTriangle, XCircle, Lightbulb } from "lucide-react";

export const Alert = ({
  children,
  variant = "info",
  title,
  className = "",
  onClose,
  icon,
}) => {
  const variants = {
    info: "bg-info/10 border-info text-info",
    success: "bg-success/10 border-success text-success",
    warning: "bg-warning/10 border-warning text-warning",
    error: "bg-error/10 border-error text-error",
    primary: "bg-primary-500/10 border-primary-500 text-primary-500",
  };

  const icons = {
    info: Info,
    success: CheckCircle2,
    warning: AlertTriangle,
    error: XCircle,
    primary: Lightbulb,
  };

  const IconComponent = icons[variant];

  return (
    <div
      className={`
      relative rounded-lg border p-4
      ${variants[variant]}
      ${className}
    `}
      role="alert"
    >
      {onClose && (
        <button
          onClick={onClose}
          aria-label="Close alert"
          className="absolute right-3 top-3 text-lg opacity-50 hover:opacity-100"
        >
          ×
        </button>
      )}
      <div className="flex items-start">
        {icon !== null && (
          <span className="mr-3 mt-0.5" aria-hidden="true">
            {icon || (IconComponent ? <IconComponent size={20} strokeWidth={1.8} /> : null)}
          </span>
        )}
        <div>
          {title && <h4 className="font-bold">{title}</h4>}
          <div className="text-sm">{children}</div>
        </div>
      </div>
    </div>
  );
};

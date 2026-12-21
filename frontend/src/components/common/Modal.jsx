// Modal.jsx
import { useEffect } from "react";

export const Modal = ({
  isOpen,
  onClose,
  children,
  title,
  size = "md",
  className = "",
}) => {
  const sizes = {
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-lg",
    xl: "max-w-xl",
    "2xl": "max-w-2xl",
    "3xl": "max-w-3xl",
    full: "max-w-full mx-4",
  };

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-full items-center justify-center p-4">
        {/* Dark obsidian scrim — never light on this inverted scale */}
        <div
          className="fixed inset-0 bg-neutral-50/70 backdrop-blur-sm"
          onClick={onClose}
        />
        <div
          role="dialog"
          aria-modal="true"
          aria-label={typeof title === "string" ? title : undefined}
          className={`
          relative w-full rounded-lg bg-neutral-200 border border-neutral-300 shadow-xl
          ${sizes[size]}
          ${className}
        `}
        >
          {(title || onClose) && (
            <div className="flex items-center justify-between border-b border-neutral-300 p-4">
              {title && <h3 className="text-lg font-bold">{title}</h3>}
              {onClose && (
                <button
                  onClick={onClose}
                  className="text-2xl text-neutral-400 hover:text-neutral-600"
                >
                  ×
                </button>
              )}
            </div>
          )}
          <div className="p-4">{children}</div>
        </div>
      </div>
    </div>
  );
};

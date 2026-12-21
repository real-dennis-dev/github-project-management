// ErrorState.jsx
import { AlertTriangle } from "lucide-react";
import { Button } from "./Button";
export const ErrorState = ({
  title = "Something went wrong",
  description = "An error occurred while loading this content.",
  error,
  onRetry,
  className = "",
}) => {
  return (
    <div
      className={`flex flex-col items-center justify-center p-8 text-center ${className}`}
    >
      <div className="mb-4 rounded-full border border-error/30 bg-error/10 p-4 text-error">
        <AlertTriangle size={32} strokeWidth={1.8} aria-hidden="true" />
      </div>
      <h3 className="mb-2 text-lg font-bold text-neutral-700">
        {title}
      </h3>
      <p className="mb-2 text-sm text-neutral-500">{description}</p>
      {error && <p className="mb-4 text-sm text-error">{error.message}</p>}
      {onRetry && (
        <Button onClick={onRetry} variant="primary" size="sm">
          Try Again
        </Button>
      )}
    </div>
  );
};

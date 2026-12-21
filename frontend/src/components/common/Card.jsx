import React from "react";

// Card chrome follows the design system: canvas surface, 1px hairline border,
// rounded-lg (8px). Hairlines are the elevation system — no soft shadows.
const Card = ({ children, className = "", hoverable = true }) => {
  return (
    <div
      className={`
      bg-neutral-100 border border-neutral-300 rounded-lg overflow-hidden
      ${
        hoverable
          ? "transition-all duration-200 hover:border-neutral-400 hover:bg-neutral-200"
          : ""
      }
      ${className}
    `}
    >
      {children}
    </div>
  );
};

export const CardHeader = ({ children, className = "" }) => {
  return (
    <div
      className={`px-6 py-4 border-b border-neutral-300 ${className}`}
    >
      {children}
    </div>
  );
};

export const CardBody = ({ children, className = "" }) => {
  return <div className={`px-6 py-4 ${className}`}>{children}</div>;
};

export const CardFooter = ({ children, className = "" }) => {
  return (
    <div
      className={`px-6 py-4 border-t border-neutral-300 bg-neutral-200 ${className}`}
    >
      {children}
    </div>
  );
};

export default Card;

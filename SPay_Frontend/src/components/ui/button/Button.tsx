import { ReactNode, ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode; // Button text or content
  size?: "xs" | "sm" | "md" | "lg" | "xl"; // Button size
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger"; // Button variant
  startIcon?: ReactNode;  
  endIcon?: ReactNode; // Icon after the text
  isLoading?: boolean; // Loading state
  fullWidth?: boolean; // Full width button
  isRounded?: boolean; // Fully rounded button
}

const Button: React.FC<ButtonProps> = ({
  children,
  size = "md",
  variant = "primary",
  startIcon,
  endIcon,
  isLoading = false,
  fullWidth = false,
  isRounded = false,
  className = "",
  disabled = false,
  ...rest
}) => {
  // Size Classes
  const sizeClasses = {
    xs: "px-2.5 py-1.5 text-xs",
    sm: "px-3.5 py-2 text-sm",
    md: "px-5 py-3 text-sm",
    lg: "px-6 py-3.5 text-base",
    xl: "px-7 py-4 text-base",
  };

  // Variant Classes
  const variantClasses = {
    primary:
      "bg-brand-500 text-white shadow-theme-xs hover:bg-brand-600 active:bg-brand-700 disabled:bg-brand-300",
    secondary:
      "bg-gray-100 text-gray-900 hover:bg-gray-200 active:bg-gray-300 disabled:bg-gray-100 disabled:text-gray-400 dark:bg-gray-700 dark:text-gray-100 dark:hover:bg-gray-600 dark:active:bg-gray-500",
    outline:
      "bg-white text-gray-700 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 active:bg-gray-100 dark:bg-gray-800 dark:text-gray-400 dark:ring-gray-700 dark:hover:bg-white/[0.03] dark:hover:text-gray-300",
    ghost:
      "text-gray-700 hover:bg-gray-100 active:bg-gray-200 disabled:text-gray-400 dark:text-gray-300 dark:hover:bg-gray-700 dark:active:bg-gray-600",
    danger:
      "bg-red-500 text-white shadow-theme-xs hover:bg-red-600 active:bg-red-700 disabled:bg-red-300",
  };

  const borderRadiusClass = isRounded ? "rounded-full" : "rounded-lg";

  return (
    <button
      className={`inline-flex items-center justify-center gap-2 font-medium transition ${
        fullWidth ? "w-full" : ""
      } ${borderRadiusClass} ${sizeClasses[size]} ${variantClasses[variant]} ${
        disabled || isLoading ? "cursor-not-allowed opacity-60" : ""
      } ${className}`}
      disabled={disabled || isLoading}
      {...rest}
    >
      {isLoading && (
        <span className="animate-spin">
          <svg
            className="h-4 w-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>
        </span>
      )}
      {!isLoading && startIcon && (
        <span className="flex items-center">{startIcon}</span>
      )}
      {children}
      {!isLoading && endIcon && (
        <span className="flex items-center">{endIcon}</span>
      )}
    </button>
  );
};

export default Button;

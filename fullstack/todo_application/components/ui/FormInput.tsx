import { InputHTMLAttributes } from "react";

interface FormInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  id: string;
  error?: string;
  helperText?: string;
  focusColor?: string;
}

export function FormInput({
  label,
  id,
  error,
  helperText,
  focusColor = "focus:ring-blue-500",
  ...props
}: FormInputProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-sm font-semibold text-gray-700 mb-2"
      >
        {label}
      </label>
      <input
        id={id}
        className={`w-full px-4 py-3 border-2 ${
          error ? "border-red-300" : "border-gray-200"
        } rounded-xl focus:outline-none focus:ring-2 ${focusColor} focus:border-transparent text-gray-900 bg-white placeholder:text-gray-400 transition-all`}
        {...props}
      />
      {helperText && (
        <p className="mt-1 text-xs text-gray-500">{helperText}</p>
      )}
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}

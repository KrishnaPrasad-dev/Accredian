interface FormInputProps {
  label: string;
  type?: "text" | "email" | "textarea";
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

export function FormInput({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  error,
}: FormInputProps) {
  const isTextarea = type === "textarea";

  return (
    <div className="mb-4">
      <label className="block text-sm font-semibold text-slate-900 mb-2">{label}</label>
      {isTextarea ? (
        <textarea
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-500 focus:border-[#2a72da] focus:outline-none focus:ring-1 focus:ring-[#2a72da]"
          rows={4}
        />
      ) : (
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-500 focus:border-[#2a72da] focus:outline-none focus:ring-1 focus:ring-[#2a72da]"
        />
      )}
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
}

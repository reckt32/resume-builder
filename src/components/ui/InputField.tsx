"use client";

interface InputFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  placeholder?: string;
}

export default function InputField({
  id,
  label,
  value,
  onChange,
  type = "text",
  placeholder,
}: InputFieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={id}
        className="text-[11px] font-bold uppercase tracking-widest text-slate-400/90 pl-1"
      >
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-2xl border border-slate-700/50 bg-slate-900/40 px-4 py-3.5 text-[15px] text-slate-100 placeholder-slate-500 shadow-inner outline-none transition-all duration-300 hover:border-slate-600/80 focus:border-indigo-500/70 focus:bg-slate-900/80 focus:ring-4 focus:ring-indigo-500/15"
      />
    </div>
  );
}

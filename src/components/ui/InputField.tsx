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
        className="text-[11px] font-bold uppercase tracking-widest text-zinc-400/90 pl-1"
      >
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-2xl border border-zinc-800/80 bg-zinc-900/50 px-4 py-3.5 text-[15px] text-zinc-100 placeholder-zinc-500 shadow-inner outline-none transition-all duration-300 hover:border-zinc-700 focus:border-zinc-500 focus:bg-zinc-900 focus:ring-4 focus:ring-zinc-500/10"
      />
    </div>
  );
}

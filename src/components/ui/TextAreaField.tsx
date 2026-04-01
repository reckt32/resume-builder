"use client";

interface TextAreaFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
}

export default function TextAreaField({
  id,
  label,
  value,
  onChange,
  placeholder,
  rows = 4,
}: TextAreaFieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={id}
        className="text-[11px] font-bold uppercase tracking-widest text-zinc-400/90 pl-1"
      >
        {label}
      </label>
      <textarea
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        className="w-full resize-none rounded-2xl border border-zinc-800/80 bg-zinc-900/50 px-4 py-3.5 text-[15px] leading-relaxed text-zinc-100 placeholder-zinc-500 shadow-inner outline-none transition-all duration-300 hover:border-zinc-700 focus:border-zinc-500 focus:bg-zinc-900 focus:ring-4 focus:ring-zinc-500/10"
      />
    </div>
  );
}

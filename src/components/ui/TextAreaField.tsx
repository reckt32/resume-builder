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
        className="text-[11px] font-bold uppercase tracking-widest text-slate-400/90 pl-1"
      >
        {label}
      </label>
      <textarea
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        className="w-full resize-none rounded-2xl border border-slate-700/50 bg-slate-900/40 px-4 py-3.5 text-[15px] leading-relaxed text-slate-100 placeholder-slate-500 shadow-inner outline-none transition-all duration-300 hover:border-slate-600/80 focus:border-indigo-500/70 focus:bg-slate-900/80 focus:ring-4 focus:ring-indigo-500/15"
      />
    </div>
  );
}

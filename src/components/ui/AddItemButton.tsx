"use client";

interface AddItemButtonProps {
  label: string;
  onClick: () => void;
}

export default function AddItemButton({ label, onClick }: AddItemButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex w-full items-center justify-center gap-2.5 rounded-2xl border-2 border-dashed border-zinc-800 bg-zinc-900/40 px-4 py-4 text-[15px] font-semibold tracking-wide text-zinc-400 transition-all duration-300 hover:border-zinc-600 hover:bg-zinc-800 hover:text-zinc-200 active:scale-[0.98]"
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M8 3V13M3 8H13"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      {label}
    </button>
  );
}

function Loader({ label = "Loading", className = "" }) {
  return (
    <div className={`flex min-h-40 items-center justify-center gap-3 text-sm text-slate-600 ${className}`} role="status" aria-live="polite">
      <span className="size-5 animate-spin rounded-full border-2 border-[#d6e5d5] border-t-[#2E7D32]" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}

export default Loader;

export default function InputField({
  id,
  label,
  icon: Icon,
  error,
  rightSlot,
  ...props
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-xs font-medium text-brand"
      >
        {label}
      </label>
      <div
        className={`flex items-center gap-2 rounded-xl border bg-white px-3 transition ${
          error ? "border-red-400" : "border-line focus-within:border-brand"
        }`}
      >
        {Icon && <Icon size={16} className="shrink-0 text-slate-400" />}
        <input
          id={id}
          className="w-full bg-transparent py-3 text-sm text-brand outline-none placeholder:text-slate-400"
          {...props}
        />
        {rightSlot}
      </div>
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}

export function Button({ children, className, variant, ...props }) {
  const base = "font-semibold rounded shadow"
  const variantClass = variant === "outline" ? "border border-white bg-transparent text-white hover:bg-white hover:text-black" : "bg-red-600 text-white hover:bg-red-700"
  return <button className={`${base} ${variantClass} ${className}`} {...props}>{children}</button>
}
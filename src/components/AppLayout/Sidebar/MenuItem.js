import { clsx } from "clsx";

export default function MenuItem({
  icon,
  label,
  onClick,
  isActive,
  href = "#",
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={clsx(
        isActive ? "bg-[#f4f4f4]" : "",
        "flex items-center gap-1.5 group cursor-pointer py-3.5 px-6 text-sm",
      )}
    >
      <div
        className={clsx(
          "[&_svg]:w-[20px] [&_svg]:h-[20px]",
          isActive ? "text-[#007bff]" : "text-[#999] group-hover:text-[#333]",
        )}
      >
        {icon}
      </div>
      <div
        className={clsx(
          isActive ? "text-[#007bff]" : "text-[#333]",
          "font-medium",
        )}
      >
        {label}
      </div>
    </a>
  );
}

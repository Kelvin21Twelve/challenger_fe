import { clsx } from "clsx";

export default function MenuItem({
  icon,
  label,
  isLabel,
  onClick,
  isActive,
  href = "#",
  hasPadding = false,
  hasBorder = false,
  withSpaceAbove = false,
}) {
  if (isLabel) {
    return (
      <div
        className={clsx(
          hasPadding ? "pb-2" : "",
          withSpaceAbove ? "mt-3" : "",
          "font-medium text-[17px] text-[#333] px-6",
          hasBorder ? "border-[#dfe0e1] border-b" : "",
          "flex items-center gap-1 group cursor-pointer",
        )}
      >
        {label}
      </div>
    );
  }

  return (
    <a
      href={href}
      onClick={onClick}
      className={clsx(
        isActive ? "bg-[#f4f4f4]" : "",
        "flex items-start gap-1 group cursor-pointer py-3.5 px-6 text-sm",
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

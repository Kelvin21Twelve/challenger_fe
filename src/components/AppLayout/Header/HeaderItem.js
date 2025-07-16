import clsx from "clsx";

export default function HeaderItem({ text, icon, isActive }) {
  return (
    <div
      className={clsx(
        "h-full px-3.5 text-sm text-center flex justify-center items-center",
        isActive ? "bg-[#0f65da]" : "",
      )}
    >
      <div>
        <div>
          <div className="inline-block [&_svg]:w-[20px] [&_svg]:h-[20px]">
            {icon}
          </div>
        </div>
        <div className="leading-none pt-0.5">{text}</div>
      </div>
    </div>
  );
}

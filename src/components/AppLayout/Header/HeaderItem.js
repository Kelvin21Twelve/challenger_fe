import clsx from "clsx";
import Link from "next/link";

function ItemWrapper({ label, icon, isActive }) {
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
        <div className="leading-none pt-0.5">{label}</div>
      </div>
    </div>
  );
}

export default function HeaderItem({ path, subPath = "", onClick, ...rest }) {
  return path !== "#" ? (
    <Link href={path + subPath} className="h-full">
      <ItemWrapper {...rest} />
    </Link>
  ) : (
    <button type="button" onClick={onClick} className="cursor-pointer">
      <ItemWrapper {...rest} />
    </button>
  );
}

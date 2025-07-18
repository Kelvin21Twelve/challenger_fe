import { clsx } from "clsx";

export function Card({ label, value, color }) {
  return (
    <div className="border rounded shadow-lg border-[#dfdfdf] py-6 px-5">
      <div className={clsx("uppercase font-bold text-sm pb-1", color)}>
        {label}
      </div>
      <div className="font-bold text-xl">{value}</div>
    </div>
  );
}

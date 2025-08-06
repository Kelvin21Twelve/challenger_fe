import { Input, Spin } from "antd";

export function SearchBar({ setQueryValue, isSearchLoading }) {
  return (
    <div className="flex justify-end">
      <div className="flex items-center gap-2 pb-3">
        <div className="font-semibold">Search:</div>
        <div>
          <Input
            placeholder="Search"
            suffix={
              <div className="w-6 flex items-center justify-end">
                {isSearchLoading && <Spin size="small" />}
              </div>
            }
            onChange={(e) => setQueryValue(e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}

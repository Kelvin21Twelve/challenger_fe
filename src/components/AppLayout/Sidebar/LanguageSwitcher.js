import { Select } from "antd";

export default function LanguageSwitcher() {
  return (
    <div className="px-6 py-2.5">
      <Select
        showSearch
        defaultValue="en"
        className="w-full"
        filterOption={(input, option) =>
          (option?.label ?? "").toLowerCase().includes(input.toLowerCase())
        }
        options={[
          { value: "en", label: "English" },
          { value: "ar", label: "Arabic" },
        ]}
      />
    </div>
  );
}

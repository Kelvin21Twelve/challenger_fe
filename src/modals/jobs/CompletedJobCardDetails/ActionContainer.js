import { Input, Form } from "antd";
import { useTranslations } from "next-intl";

import FiledSet from "@/components/FiledSet";

const { Item } = Form;

export default function ActionContainer({ data }) {
  const t = useTranslations("modals");
  const { delivery_date, approved, returned, warranty } = data;

  return (
    <FiledSet>
      <div>
        <Form layout="vertical">
          <div className="grid grid-cols-2 gap-y-0 gap-x-6">
            <Item label={t("Approved")}>
              <Input disabled value={approved} />
            </Item>

            <Item label={t("Warranty")}>
              <Input disabled value={warranty} />
            </Item>

            <Item label={t("Returned")}>
              <Input disabled value={returned} />
            </Item>

            <Item label={t("Delivery Date")}>
              <Input disabled value={delivery_date} />
            </Item>
          </div>
        </Form>
      </div>
    </FiledSet>
  );
}

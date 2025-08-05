import { Button } from "antd";
import { faSave } from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faX,
  faPlus,
  faEdit,
  faTrash,
} from "@fortawesome/free-solid-svg-icons";

export function Actions({ hasEmployee, isFormLock, onAction }) {
  return (
    <div className="flex items-center gap-0.5">
      <Button
        type="primary"
        onClick={() => onAction("add")}
        className="!rounded-tr-none !rounded-br-none"
      >
        <FontAwesomeIcon icon={faPlus} className="!h-4.5" />
      </Button>

      {hasEmployee && (
        <Button
          type="primary"
          onClick={() => onAction("edit")}
          className="!rounded-none !bg-[#28a745]"
        >
          <FontAwesomeIcon icon={faEdit} className="!h-4" />
        </Button>
      )}

      {!isFormLock && (
        <Button
          type="primary"
          onClick={() => onAction("save")}
          className="!rounded-none !bg-[#ffc107]"
        >
          <FontAwesomeIcon icon={faSave} className="!h-4.5" />
        </Button>
      )}

      {hasEmployee && (
        <Button
          type="primary"
          onClick={() => onAction("delete")}
          className="!rounded-none !bg-[#dc3545]"
        >
          <FontAwesomeIcon icon={faTrash} />
        </Button>
      )}

      <Button
        type="primary"
        onClick={() => onAction("cancel")}
        className="!rounded-tl-none !rounded-bl-none !bg-[#6c757d]"
      >
        <FontAwesomeIcon icon={faX} />
      </Button>
    </div>
  );
}

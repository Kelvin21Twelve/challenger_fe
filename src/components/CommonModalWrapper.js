import { useContext } from "react";

import { ModelContext, ACTIONS } from "@/contexts/ModelContexts";

import SparePartsSalesFormModal from "@/modals/jobs/SparePartsSalesForm";
import ChangePasswordModal from "@/modals/common/ChangePassword";

export default function CommonModalWrapper() {
  const [state, dispatch] = useContext(ModelContext);

  return (
    <div>
      <SparePartsSalesFormModal
        onClose={() =>
          dispatch({ type: ACTIONS.toggleSparePartsSalesFormModal })
        }
        open={state.isSparePartsSalesFormModalOpen}
      />

      <ChangePasswordModal
        open={state.isChangePasswordModalOpen}
        onClose={() =>
          dispatch({ type: ACTIONS.toggleIsChangePasswordModalOpen })
        }
      />
    </div>
  );
}

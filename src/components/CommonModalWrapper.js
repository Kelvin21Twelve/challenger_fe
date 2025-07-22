import { useContext } from "react";

import { ModelContext, ACTIONS } from "@/contexts/ModelContexts";

import SparePartsSalesFormModal from "@/modals/jobs/SparePartsSalesForm";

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
    </div>
  );
}

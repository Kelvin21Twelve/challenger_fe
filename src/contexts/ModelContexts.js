import Swal from "sweetalert2";
import { createContext, useReducer } from "react";

export const ModelContext = createContext();

export const ACTIONS = {
  toggleIsChangePasswordModalOpen: "TICPMO",
  toggleSparePartsSalesFormModal: "TSPSFM",
  resetSystemToDefaultAction: "RSTDA",
  toggleIsSearchModalOpen: "TISMO",
  clearInventoryAction: "CIA",
};

const handleResetSystemToDefaultAction = async () => {
  const { isConfirmed } = await Swal.fire({
    icon: "warning",
    showCancelButton: true,
    cancelButtonText: "Cancel",
    confirmButtonColor: "#007bff",
    confirmButtonText: "Yes, delete it!",
    cancelButtonColor: "rgb(221, 51, 51)",
    title: "Are you sure?",
    text: "You won't be able to revert this!",
  });

  if (isConfirmed) window.alert("reset");
};

const handleClearInventoryAction = async () => {
  const { isConfirmed } = await Swal.fire({
    icon: "warning",
    showCancelButton: true,
    cancelButtonText: "Cancel",
    confirmButtonColor: "#007bff",
    confirmButtonText: "Yes, delete it!",
    cancelButtonColor: "rgb(221, 51, 51)",
    title: "Are you sure?",
    text: "You won't be able to revert this!",
  });

  if (isConfirmed) window.alert("clear");
};

function reducer(state, { type }) {
  if (type === ACTIONS.toggleSparePartsSalesFormModal) {
    return {
      ...state,
      isChangePasswordModalOpen: !state.isChangePasswordModalOpen,
      isSparePartsSalesFormModalOpen: !state.isSparePartsSalesFormModalOpen,
    };
  }

  if (type === ACTIONS.toggleIsChangePasswordModalOpen) {
    return {
      ...state,
      isChangePasswordModalOpen: !state.isChangePasswordModalOpen,
    };
  }

  if (type === ACTIONS.toggleIsSearchModalOpen) {
    return {
      ...state,
      isSearchModalOpen: !state.isSearchModalOpen,
    };
  }

  if (type === ACTIONS.resetSystemToDefaultAction)
    handleResetSystemToDefaultAction();

  if (type === ACTIONS.clearInventoryAction) handleClearInventoryAction();

  return state;
}

export default function ModelProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, {
    isSparePartsSalesFormModalOpen: false,
    isChangePasswordModalOpen: false,
    isSearchModalOpen: false,
  });

  return (
    <ModelContext.Provider value={[state, dispatch]}>
      {children}
    </ModelContext.Provider>
  );
}

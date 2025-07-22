import { createContext, useReducer } from "react";

export const ModelContext = createContext();

export const ACTIONS = {
  toggleIsChangePasswordModalOpen: "TICPMO",
  toggleSparePartsSalesFormModal: "TSPSFM",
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

  return state;
}

export default function ModelProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, {
    isSparePartsSalesFormModalOpen: false,
    isChangePasswordModalOpen: false,
  });

  return (
    <ModelContext.Provider value={[state, dispatch]}>
      {children}
    </ModelContext.Provider>
  );
}

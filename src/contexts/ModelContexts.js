import { createContext, useReducer } from "react";

export const ModelContext = createContext();

export const ACTIONS = {
  toggleSparePartsSalesFormModal: "TSPSFM",
};

function reducer(state, { type }) {
  if (type === ACTIONS.toggleSparePartsSalesFormModal) {
    return {
      ...state,
      isSparePartsSalesFormModalOpen: !state.isSparePartsSalesFormModalOpen,
    };
  }

  return state;
}

export default function ModelProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, {
    isSparePartsSalesFormModalOpen: false,
  });

  return (
    <ModelContext.Provider value={[state, dispatch]}>
      {children}
    </ModelContext.Provider>
  );
}

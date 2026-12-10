import { createContext, useContext, useState, useCallback } from "react";
import { Snackbar, Alert } from "@mui/material";

const NotifyContext = createContext(() => {});
export const useNotify = () => useContext(NotifyContext);

export function NotifyProvider({ children }) {
  const [state, setState] = useState({ open: false, msg: "", severity: "success" });
  const notify = useCallback((msg, severity = "success") => setState({ open: true, msg, severity }), []);
  return (
    <NotifyContext.Provider value={notify}>
      {children}
      <Snackbar open={state.open} autoHideDuration={4000} onClose={() => setState((s) => ({ ...s, open: false }))}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}>
        <Alert severity={state.severity} variant="filled" sx={{ width: "100%" }}>{state.msg}</Alert>
      </Snackbar>
    </NotifyContext.Provider>
  );
}

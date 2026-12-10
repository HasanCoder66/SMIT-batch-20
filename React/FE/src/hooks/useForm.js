import { useState } from "react";
import { useNotify } from "../components/Notifier.jsx";

export function useForm(initial) {
  const [values, setValues] = useState(initial);
  const onChange = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }));
  return { values, setValues, onChange };
}

// wraps an async action: loading state + error toast
export function useSubmit(fn) {
  const notify = useNotify();
  const [loading, setLoading] = useState(false);
  const run = async (e) => {
    e?.preventDefault?.();
    setLoading(true);
    try { await fn(); } catch (err) { notify(err.message, "error"); } finally { setLoading(false); }
  };
  return [run, loading];
}

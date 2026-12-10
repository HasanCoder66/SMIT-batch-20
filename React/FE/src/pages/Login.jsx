import { Link, useNavigate, useLocation } from "react-router-dom";
import { Link as MuiLink, Box } from "@mui/material";
import { LockOutlined } from "@mui/icons-material";
import AuthCard from "../components/AuthCard.jsx";
import FormField from "../components/FormField.jsx";
import SubmitButton from "../components/SubmitButton.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { useNotify } from "../components/Notifier.jsx";
import { useForm, useSubmit } from "../hooks/useForm.js";

export default function Login() {
  const { login } = useAuth();
  const notify = useNotify();
  const nav = useNavigate();
  const loc = useLocation();
  const { values, onChange } = useForm({ email: "", password: "" });
  const [submit, loading] = useSubmit(async () => {
    await login(values.email, values.password);
    notify("Welcome back!");
    nav(loc.state?.from || "/profile", { replace: true });
  });

  return (
    <AuthCard icon={<LockOutlined />} title="Welcome back" subtitle="Apne account mein login karein"
      footer={<>Account nahi hai? <MuiLink component={Link} to="/signup">Sign up</MuiLink></>}>
      <form onSubmit={submit}>
        <FormField label="Email" name="email" type="email" value={values.email} onChange={onChange} />
        <FormField label="Password" name="password" type="password" value={values.password} onChange={onChange} />
        <Box textAlign="right"><MuiLink component={Link} to="/forgot-password" variant="body2">Forgot password?</MuiLink></Box>
        <SubmitButton loading={loading}>Login</SubmitButton>
      </form>
    </AuthCard>
  );
}

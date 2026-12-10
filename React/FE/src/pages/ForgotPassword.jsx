import { Link, useNavigate } from "react-router-dom";
import { Link as MuiLink } from "@mui/material";
import { LockResetOutlined } from "@mui/icons-material";
import AuthCard from "../components/AuthCard.jsx";
import FormField from "../components/FormField.jsx";
import SubmitButton from "../components/SubmitButton.jsx";
import { authApi } from "../api/index.js";
import { useNotify } from "../components/Notifier.jsx";
import { useForm, useSubmit } from "../hooks/useForm.js";

export default function ForgotPassword() {
  const notify = useNotify();
  const nav = useNavigate();
  const { values, onChange } = useForm({ email: "" });
  const [submit, loading] = useSubmit(async () => {
    await authApi.forgotPassword(values);
    notify("Temporary password email par bhej diya gaya");
    nav("/reset-password", { state: { email: values.email } });
  });

  return (
    <AuthCard icon={<LockResetOutlined />} title="Forgot password?" subtitle="Apni email likhein, hum temporary password bhejenge"
      footer={<MuiLink component={Link} to="/login">Back to login</MuiLink>}>
      <form onSubmit={submit}>
        <FormField label="Email" name="email" type="email" value={values.email} onChange={onChange} />
        <SubmitButton loading={loading}>Send temporary password</SubmitButton>
      </form>
    </AuthCard>
  );
}

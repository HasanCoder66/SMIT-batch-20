import { useLocation, useNavigate } from "react-router-dom";
import { VpnKeyOutlined } from "@mui/icons-material";
import AuthCard from "../components/AuthCard.jsx";
import FormField from "../components/FormField.jsx";
import SubmitButton from "../components/SubmitButton.jsx";
import { authApi } from "../api/index.js";
import { useNotify } from "../components/Notifier.jsx";
import { useForm, useSubmit } from "../hooks/useForm.js";

export default function ResetPassword() {
  const notify = useNotify();
  const nav = useNavigate();
  const { state } = useLocation();
  const { values, onChange } = useForm({ email: state?.email || "", password: "", newPassword: "", confirmPassword: "" });
  const [submit, loading] = useSubmit(async () => {
    if (values.newPassword.length < 8) throw new Error("Naya password kam az kam 8 characters ka ho");
    if (values.newPassword !== values.confirmPassword) throw new Error("Passwords match nahi karte");
    await authApi.updatePassword(values); // `password` = temporary password from email
    notify("Password update ho gaya! Ab login karein.");
    nav("/login");
  });

  return (
    <AuthCard icon={<VpnKeyOutlined />} title="Set new password" subtitle="Email mein aaya temporary password aur naya password likhein">
      <form onSubmit={submit}>
        <FormField label="Email" name="email" type="email" value={values.email} onChange={onChange} />
        <FormField label="Temporary password (from email)" name="password" value={values.password} onChange={onChange} />
        <FormField label="New password" name="newPassword" type="password" value={values.newPassword} onChange={onChange} />
        <FormField label="Confirm password" name="confirmPassword" type="password" value={values.confirmPassword} onChange={onChange} />
        <SubmitButton loading={loading}>Update password</SubmitButton>
      </form>
    </AuthCard>
  );
}

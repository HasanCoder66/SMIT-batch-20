import { Link, useNavigate } from "react-router-dom";
import { Link as MuiLink } from "@mui/material";
import { PersonAddOutlined } from "@mui/icons-material";
import AuthCard from "../components/AuthCard.jsx";
import FormField from "../components/FormField.jsx";
import SubmitButton from "../components/SubmitButton.jsx";
import { userApi } from "../api/index.js";
import { useNotify } from "../components/Notifier.jsx";
import { useForm, useSubmit } from "../hooks/useForm.js";

export default function Signup() {
  const notify = useNotify();
  const nav = useNavigate();
  const { values, onChange } = useForm({ username: "", email: "", password: "", age: "" });
  const [submit, loading] = useSubmit(async () => {
    if (values.username.length < 3) throw new Error("Username kam az kam 3 characters ka ho");
    if (values.password.length < 8) throw new Error("Password kam az kam 8 characters ka ho");
    // NOTE: role is intentionally NOT sent (see backend review)
    const { username, email, password, age } = values;
    await userApi.signup({ username, email, password, ...(age && { age: Number(age) }) });
    notify("Account ban gaya! Email par OTP bheja gaya hai.");
    nav("/verify-otp", { state: { email } });
  });

  return (
    <AuthCard icon={<PersonAddOutlined />} title="Create account" subtitle="Chand seconds mein register karein"
      footer={<>Pehle se account hai? <MuiLink component={Link} to="/login">Login</MuiLink></>}>
      <form onSubmit={submit}>
        <FormField label="Username" name="username" value={values.username} onChange={onChange} />
        <FormField label="Email" name="email" type="email" value={values.email} onChange={onChange} />
        <FormField label="Password" name="password" type="password" value={values.password} onChange={onChange}
          helperText="Minimum 8 characters" />
        <FormField label="Age (optional)" name="age" type="number" required={false} value={values.age} onChange={onChange} />
        <SubmitButton loading={loading}>Sign up</SubmitButton>
      </form>
    </AuthCard>
  );
}

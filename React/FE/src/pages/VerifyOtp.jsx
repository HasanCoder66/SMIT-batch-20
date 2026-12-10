import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button, Typography } from "@mui/material";
import { MarkEmailReadOutlined } from "@mui/icons-material";
import AuthCard from "../components/AuthCard.jsx";
import FormField from "../components/FormField.jsx";
import SubmitButton from "../components/SubmitButton.jsx";
import { authApi } from "../api/index.js";
import { useNotify } from "../components/Notifier.jsx";
import { useForm, useSubmit } from "../hooks/useForm.js";

export default function VerifyOtp() {
  const notify = useNotify();
  const nav = useNavigate();
  const { state } = useLocation();
  const { values, onChange } = useForm({ email: state?.email || "", otp: "" });
  const [seconds, setSeconds] = useState(60); // backend OTP expires in 60s

  useEffect(() => {
    if (seconds <= 0) return;
    const t = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [seconds]);

  const [verify, verifying] = useSubmit(async () => {
    await authApi.verifyOtp(values);
    notify("Email verify ho gayi! Ab login karein.");
    nav("/login");
  });
  const [resend, resending] = useSubmit(async () => {
    await authApi.resendOtp({ email: values.email });
    setSeconds(60);
    notify("Naya OTP bhej diya gaya");
  });

  return (
    <AuthCard icon={<MarkEmailReadOutlined />} title="Verify your email" subtitle="Email par aaya hua 4-character OTP likhein">
      <form onSubmit={verify}>
        <FormField label="Email" name="email" type="email" value={values.email} onChange={onChange} />
        <FormField label="OTP" name="otp" value={values.otp} onChange={onChange} inputProps={{ maxLength: 4, style: { letterSpacing: 8, textAlign: "center", fontSize: 22 } }} />
        <SubmitButton loading={verifying}>Verify</SubmitButton>
      </form>
      <Typography variant="body2" color="text.secondary" textAlign="center" mt={2}>
        {seconds > 0 ? `OTP ${seconds}s mein expire hoga` : "OTP expire ho gaya"}
      </Typography>
      <Button fullWidth sx={{ mt: 1 }} disabled={resending || !values.email} onClick={resend}>Resend OTP</Button>
    </AuthCard>
  );
}

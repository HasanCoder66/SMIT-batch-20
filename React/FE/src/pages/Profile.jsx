import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Paper, Avatar, Typography, Chip, Button, Stack, Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions } from "@mui/material";
import FormField from "../components/FormField.jsx";
import SubmitButton from "../components/SubmitButton.jsx";
import { userApi } from "../api/index.js";
import { useAuth } from "../context/AuthContext.jsx";
import { useNotify } from "../components/Notifier.jsx";
import { useForm, useSubmit } from "../hooks/useForm.js";

export default function Profile() {
  const { user, refreshUser, logout } = useAuth();
  const notify = useNotify();
  const nav = useNavigate();
  const [confirm, setConfirm] = useState(false);
  const { values, onChange } = useForm({ username: user.username, age: user.age ?? "", about: user.about ?? "" });

  const [save, saving] = useSubmit(async () => {
    await userApi.update({ username: values.username, about: values.about, ...(values.age !== "" && { age: Number(values.age) }) });
    await refreshUser();
    notify("Profile update ho gayi");
  });
  const [remove, removing] = useSubmit(async () => {
    await userApi.remove();
    logout();
    notify("Account delete ho gaya");
    nav("/signup");
  });

  return (
    <Box sx={{ maxWidth: 720, mx: "auto", p: { xs: 2, sm: 4 } }}>
      <Paper elevation={0} sx={{ p: 3, mb: 3, border: "1px solid #e6e8f5", display: "flex", alignItems: "center", gap: 2 }}>
        <Avatar sx={{ width: 64, height: 64, bgcolor: "primary.main", fontSize: 28 }}>{user.username[0].toUpperCase()}</Avatar>
        <Box flexGrow={1}>
          <Typography variant="h6" fontWeight={700}>{user.username}</Typography>
          <Typography variant="body2" color="text.secondary">{user.email}</Typography>
        </Box>
        <Stack spacing={1} alignItems="flex-end">
          <Chip size="small" label={user.role} color={user.role === "admin" ? "secondary" : "default"} />
          <Chip size="small" label={user.isEmailVerified ? "Verified" : "Not verified"} color={user.isEmailVerified ? "success" : "warning"} />
        </Stack>
      </Paper>

      <Paper elevation={0} sx={{ p: 3, border: "1px solid #e6e8f5" }}>
        <Typography variant="subtitle1" fontWeight={700}>Edit profile</Typography>
        <form onSubmit={save}>
          <FormField label="Username" name="username" value={values.username} onChange={onChange} />
          <FormField label="Age" name="age" type="number" required={false} value={values.age} onChange={onChange} />
          <FormField label="About" name="about" required={false} multiline minRows={3} value={values.about} onChange={onChange} />
          <SubmitButton loading={saving} fullWidth={false}>Save changes</SubmitButton>
        </form>
      </Paper>

      <Paper elevation={0} sx={{ p: 3, mt: 3, border: "1px solid #ffd4d4" }}>
        <Typography variant="subtitle1" fontWeight={700} color="error">Danger zone</Typography>
        <Typography variant="body2" color="text.secondary" mb={2}>Account delete karne ke baad data wapas nahi aayega.</Typography>
        <Button color="error" variant="outlined" onClick={() => setConfirm(true)}>Delete account</Button>
      </Paper>

      <Dialog open={confirm} onClose={() => setConfirm(false)}>
        <DialogTitle>Account delete karein?</DialogTitle>
        <DialogContent><DialogContentText>Yeh action undo nahi ho sakta.</DialogContentText></DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirm(false)}>Cancel</Button>
          <Button color="error" disabled={removing} onClick={remove}>Delete</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

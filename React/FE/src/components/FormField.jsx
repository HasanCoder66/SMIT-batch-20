import { useState } from "react";
import { TextField, InputAdornment, IconButton } from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";

// TextField with built-in password show/hide when type="password"
export default function FormField({ type = "text", ...props }) {
  const [show, setShow] = useState(false);
  const isPass = type === "password";
  return (
    <TextField fullWidth margin="normal" required type={isPass && show ? "text" : type} {...props}
      InputProps={isPass ? { endAdornment: (
        <InputAdornment position="end">
          <IconButton onClick={() => setShow((s) => !s)} edge="end" aria-label="toggle password">
            {show ? <VisibilityOff /> : <Visibility />}
          </IconButton>
        </InputAdornment>) } : undefined} />
  );
}

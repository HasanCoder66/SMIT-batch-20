import { Button, CircularProgress } from "@mui/material";

export default function SubmitButton({ loading, children, ...props }) {
  return (
    <Button type="submit" variant="contained" size="large" fullWidth disabled={loading} sx={{ mt: 2, py: 1.3 }} {...props}>
      {loading ? <CircularProgress size={24} color="inherit" /> : children}
    </Button>
  );
}

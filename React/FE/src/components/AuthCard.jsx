import { Box, Paper, Typography, Avatar } from "@mui/material";

// Shared centered card used by every auth / form page
export default function AuthCard({ icon, title, subtitle, children, footer, maxWidth = 440 }) {
  return (
    <Box sx={{ minHeight: "calc(100vh - 64px)", display: "grid", placeItems: "center", p: 2,
      background: "linear-gradient(135deg,#eef0ff 0%,#f9f5ff 100%)" }}>
      <Paper elevation={0} sx={{ width: "100%", maxWidth, p: { xs: 3, sm: 4 }, border: "1px solid #e6e8f5",
        boxShadow: "0 12px 40px rgba(91,91,214,.12)" }}>
        <Box textAlign="center" mb={3}>
          {icon && <Avatar sx={{ bgcolor: "primary.main", mx: "auto", mb: 1.5, width: 52, height: 52 }}>{icon}</Avatar>}
          <Typography variant="h5" fontWeight={700}>{title}</Typography>
          {subtitle && <Typography variant="body2" color="text.secondary" mt={0.5}>{subtitle}</Typography>}
        </Box>
        {children}
        {footer && <Box textAlign="center" mt={3}>{footer}</Box>}
      </Paper>
    </Box>
  );
}

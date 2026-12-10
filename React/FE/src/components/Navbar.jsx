import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Navbar() {
  const { user, isAdmin, logout } = useAuth();
  const nav = useNavigate();
  return (
    <AppBar position="sticky" color="inherit" elevation={0} sx={{ borderBottom: "1px solid #e6e8f5" }}>
      <Toolbar>
        <Typography variant="h6" component={RouterLink} to="/" fontWeight={800} color="primary"
          sx={{ textDecoration: "none", flexGrow: 1 }}>SMIT Portal</Typography>
        {user ? (
          <Box display="flex" gap={1}>
            {isAdmin && <Button component={RouterLink} to="/products/new">Add Product</Button>}
            <Button component={RouterLink} to="/profile">{user.username}</Button>
            <Button variant="outlined" onClick={() => { logout(); nav("/login"); }}>Logout</Button>
          </Box>
        ) : (
          <Box display="flex" gap={1}>
            <Button component={RouterLink} to="/login">Login</Button>
            <Button variant="contained" component={RouterLink} to="/signup">Sign up</Button>
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
}

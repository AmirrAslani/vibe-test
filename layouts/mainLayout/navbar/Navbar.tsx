import Link from "next/link";
import {
  AppBar,
  Toolbar,
  Box,
  Typography,
  Button,
  Avatar,
  IconButton,
  Menu,
  MenuItem,
} from "@mui/material";
import { useState } from "react";

const menuItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Support", href: "/support" },
];

export default function Navbar() {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => setAnchorEl(null);

  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        backgroundColor: "transparent",
        borderBottom: "1px solid",
        borderColor: "rgba(0, 0, 0, 0.12)",
        color: "#222222",
      }}
    >
      <Toolbar>
        {/* Logo */}
        <Box display="flex" alignItems="center" gap={1} flex={1}>
          <Typography
            component={Link}
            href="/"
            variant="h4"
            fontWeight={600}
            sx={{ textDecoration: "none", color: "#3467eb" }}
          >
            Vibe
          </Typography>
        </Box>

        {/* Center Menu */}
        <Box
          display="flex"
          gap={3}
          justifyContent="center"
          flex={1}
        >
          {menuItems.map((item) => (
            <Button
              key={item.label}
              component={Link}
              href={item.href}
              sx={{
                fontWeight: 500,
                textTransform: "none",
                color: "#222222",
                "&:hover": {
                  backgroundColor: "rgba(0, 0, 0, 0.04)",
                },
              }}
            >
              {item.label}
            </Button>
          ))}
        </Box>

        {/* Profile */}
        <Box flex={1} display="flex" justifyContent="flex-end">
          <IconButton onClick={handleOpen}>
            <Avatar
              src="/images/avatar.png"
              alt="User"
              sx={{ width: 36, height: 36 }}
            />
          </IconButton>

          <Menu
            anchorEl={anchorEl}
            open={open}
            onClose={handleClose}
            anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
            transformOrigin={{ vertical: "top", horizontal: "right" }}
          >
            <MenuItem onClick={handleClose}>Profile</MenuItem>
            <MenuItem onClick={handleClose}>Settings</MenuItem>
            <MenuItem onClick={handleClose}>Logout</MenuItem>
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

"use client";
import { Box, Typography } from "@mui/material";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
      }}
    >
      <Box
        component="aside"
        sx={{
          width: { xs: "0", md: "256px" },
          backgroundColor: "#1a1a1a",
          color: "white",
          display: { xs: "none", md: "block" },
          p: 2,
        }}
      >
        <Typography variant="h6" fontWeight={600}>
          Sidebar Admin
        </Typography>
      </Box>

      <Box
        component="main"
        sx={{
          flex: 1,
          p: 2,
          minHeight: "100vh",
        }}
      >
        {children}
      </Box>
    </Box>
  );
}

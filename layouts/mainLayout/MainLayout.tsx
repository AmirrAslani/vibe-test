"use client";
import { Box } from "@mui/material";
import Navbar from "./navbar/Navbar";
import Footer from "./footer/Footer";

export default function MainLayout({ children }: { children: React.ReactNode }) {

  return (
    <>
      <Navbar />

      <Box
        component="main"
        sx={{
          minHeight: "100vh",
          pb: { xs: "100px", sm: "80px" }
        }}
      >
        {children}
      </Box>

      <Box
        sx={{
          mt: { xs: 30, sm: 5, md: 15, lg: 20, xl: 5 },
        }}
      >
        <Footer />
      </Box>
    </>
  );
}

import { Box, Typography, Divider } from "@mui/material";
import Link from "next/link";

const footerLinks = [
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Careers", href: "/careers" },
  { label: "Support", href: "/support" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        borderTop: "1px solid",
        borderColor: "divider",
        py: { xs: 2, sm: 2 },
        minHeight: { xs: "auto", sm: "70px" },
        backgroundColor: "#f5f5f5",
        position: "sticky",
        bottom: 0,
        width: "100%",
      }}
    >

      <Box
        maxWidth="lg"
        mx="auto"
        px={2}
        display="flex"
        flexDirection={{ xs: "column", sm: "row" }}
        alignItems={{ xs: "center", sm: "center" }}
        justifyContent="space-between"
        gap={{ xs: 1.5, sm: 1 }}
        sx={{ minHeight: "70px" }}
      >
        {/* Left */}
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ order: { xs: 1, sm: 1 } }}
        >
          © {new Date().getFullYear()} Vibe
        </Typography>

        {/* Center Links */}
        <Box
          display="flex"
          flexWrap="wrap"
          justifyContent="center"
          gap={{ xs: 1.5, sm: 2 }}
          sx={{ order: { xs: 3, sm: 2 } }}
        >
          {footerLinks.map((item) => (
            <Typography
              key={item.label}
              component={Link}
              href={item.href}
              variant="caption"
              sx={{
                textDecoration: "none",
                color: "text.secondary",
                fontSize: { xs: "0.7rem", sm: "0.75rem" },
                "&:hover": {
                  color: "text.primary",
                },
              }}
            >
              {item.label}
            </Typography>
          ))}
        </Box>

        {/* Right */}
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ order: { xs: 2, sm: 3 } }}
        >
          v1.0.0
        </Typography>
      </Box>
    </Box>
  );
}

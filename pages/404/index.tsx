import Link from "next/link";
import { Box, Typography, Button } from "@mui/material";

export default function Error404() {
  return (
    <Box
      minHeight="100vh"
      display="flex"
      alignItems="center"
      justifyContent="center"
    >
      <Box textAlign="center">
        <Box
          component="img"
          src="/images/notFound.gif"
          alt="404 Error"
          sx={{
            maxWidth: "80%",
            mb: 0,
          }}
        />

        <Typography
          variant="h1"
          sx={{
            fontSize: { xs: "90px", sm: "114px" },
            fontWeight: 600,
            color: "primary.main",
            lineHeight: 1,
          }}
        >
          404
        </Typography>

        <Typography
          variant="body1"
          sx={{
            color: "text.secondary",
            mt: { xs: 0, sm: 2 },
          }}
        >
          The page you are looking for was not found.
        </Typography>

        <Box mt={{ xs: 3, sm: 5 }}>
          <Link href="/" passHref>
            <Button
              variant="contained"
              sx={{
                px: 4,
                py: 1,
                borderRadius: 2,
                background:
                  "linear-gradient(90deg,rgb(0, 81, 255) 0%,rgb(0, 217, 255) 100%)",
                "&:hover": {
                  background:
                    "linear-gradient(90deg,rgb(0, 75, 214) 0%,rgb(0, 176, 230) 100%)",
                },
              }}
            >
              Go to Home
            </Button>
          </Link>
        </Box>
      </Box>
    </Box>
  );
}

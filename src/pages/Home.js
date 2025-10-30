import React from "react";
import { Link } from "react-router-dom";
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Stack,
} from "@mui/material";

const Home = () => {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #E3F2FD, #BBDEFB)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        p: 2,
      }}
    >
      <Card
        sx={{
          maxWidth: 480,
          width: "100%",
          textAlign: "center",
          boxShadow: 6,
          borderRadius: 4,
          p: 3,
          background: "#fff",
          transition: "transform 0.3s ease, box-shadow 0.3s ease",
          "&:hover": {
            transform: "translateY(-6px)",
            boxShadow: 10,
          },
        }}
      >
        <CardContent>
          <Typography
            variant="h4"
            fontWeight={700}
            gutterBottom
            color="primary"
            sx={{
              fontFamily: "Be Vietnam Pro, sans-serif",
              mb: 1,
            }}
          >
            🧘 Welcome to Prakriti App
          </Typography>

          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ mb: 4, fontSize: "1.05rem" }}
          >
            Discover your unique body constitution —{" "}
            <b>Vata, Pitta, or Kapha</b> — and follow personalized Ayurvedic
            wellness recommendations for a balanced lifestyle.
          </Typography>

          <Stack spacing={2}>
            <Button
              variant="contained"
              component={Link}
              to="/dashboard"
              sx={{
                fontWeight: 600,
                textTransform: "none",
                py: 1.2,
                borderRadius: 2,
                fontSize: "1rem",
                backgroundColor: "#1976D2",
                "&:hover": { backgroundColor: "#1565C0" },
              }}
            >
              Go to Dashboard
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Home;

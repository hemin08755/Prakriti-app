// src/pages/Dashboard.js
import React from "react";
import { Link, Outlet } from "react-router-dom";
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Stack,
  Divider,
} from "@mui/material";

const Dashboard = () => {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #E3F2FD, #E8F5E9)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        p: { xs: 2, md: 4 },
      }}
    >
      {/* Header */}
      <Box textAlign="center" sx={{ mb: 4 }}>
        <Typography
          variant="h4"
          fontWeight={700}
          color="primary"
          sx={{
            mb: 1,
            fontFamily: "Be Vietnam Pro, sans-serif",
          }}
        >
          🌿 Prakriti Wellness
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Explore your personalized Ayurvedic wellness journey.
        </Typography>
      </Box>

      {/* Navigation Buttons */}
      <Card
        sx={{
          maxWidth: 900,
          width: "100%",
          boxShadow: 6,
          borderRadius: 3,
          mb: 4,
          background: "rgba(255,255,255,0.85)",
          backdropFilter: "blur(8px)",
        }}
      >
        <CardContent>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
            justifyContent="center"
            alignItems="center"
            divider={<Divider orientation="vertical" flexItem />}
            sx={{ flexWrap: "wrap", gap: 2 }}
          >
            <Button component={Link} to="/" variant="contained" sx={navBtn("#455A64", "#263238")}>
              🏠 Home
            </Button>
            <Button component={Link} to="profile" variant="contained" sx={navBtn("#1976D2", "#1565C0")}>
              User Profile
            </Button>
            <Button component={Link} to="quiz" variant="contained" sx={navBtn("#43A047", "#2E7D32")}>
              Prakriti Quiz
            </Button>
            <Button component={Link} to="diet" variant="contained" sx={navBtn("#FB8C00", "#EF6C00")}>
              Diet Chart
            </Button>
            <Button component={Link} to="schedule" variant="contained" sx={navBtn("#8E24AA", "#6A1B9A")}>
              Daily Schedule
            </Button>
            <Button component={Link} to="followups" variant="contained" sx={navBtn("#0288D1", "#0277BD")}>
              Follow Ups
            </Button>
            <Button component={Link} to="admin" variant="contained" sx={navBtn("#C62828", "#B71C1C")}>
              Admin Panel
            </Button>
          </Stack>
        </CardContent>
      </Card>

      {/* Dynamic Content */}
      <Card
        sx={{
          maxWidth: 950,
          width: "100%",
          boxShadow: 5,
          borderRadius: 3,
          backgroundColor: "#fff",
          p: { xs: 2, md: 3 },
        }}
      >
        <Outlet /> {/* Child pages will load here */}
      </Card>
    </Box>
  );
};

// Reusable Button Style
const navBtn = (bg, hover) => ({
  backgroundColor: bg,
  "&:hover": { backgroundColor: hover },
  textTransform: "none",
  fontWeight: 600,
  borderRadius: 2,
  px: 3,
});

export default Dashboard;

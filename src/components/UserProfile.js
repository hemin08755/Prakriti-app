import React, { useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Stack,
  Divider,
  Snackbar,
  Alert,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

const UserProfile = () => {
  const [form, setForm] = useState({ name: "", age: "", health: "" });
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!form.name.trim() || !form.age.trim() || !form.health.trim()) {
      setError("Please fill all fields.");
      return;
    }

    // ✅ Save as array of profiles
    const existing = JSON.parse(localStorage.getItem("userProfiles")) || [];
    const updated = [...existing, form];
    localStorage.setItem("userProfiles", JSON.stringify(updated));

    setForm({ name: "", age: "", health: "" });
    setError("");
    setOpen(true);

    setTimeout(() => {
      navigate("/dashboard/quiz");
    }, 1500);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #E3F2FD, #E8F5E9)",
        p: 2,
      }}
    >
      <Card
        sx={{
          width: "100%",
          maxWidth: 420,
          boxShadow: 5,
          borderRadius: 3,
          p: 2,
        }}
      >
        <CardContent>
          <Typography
            variant="h5"
            fontWeight={600}
            textAlign="center"
            sx={{ color: "#1976D2", mb: 2 }}
          >
            User Profile
          </Typography>

          <Stack spacing={2}>
            <TextField
              label="Name"
              name="name"
              value={form.name}
              onChange={handleChange}
              fullWidth
            />
            <TextField
              label="Age"
              name="age"
              type="number"
              value={form.age}
              onChange={handleChange}
              fullWidth
            />
            <TextField
              label="Health Info"
              name="health"
              value={form.health}
              onChange={handleChange}
              fullWidth
              multiline
              rows={3}
            />

            {error && (
              <Typography color="error" textAlign="center">
                {error}
              </Typography>
            )}

            <Button
              variant="contained"
              fullWidth
              sx={{ mt: 1, backgroundColor: "#1976D2" }}
              onClick={handleSubmit}
            >
              Save Profile
            </Button>
          </Stack>
        </CardContent>
      </Card>

      <Snackbar
        open={open}
        autoHideDuration={1500}
        onClose={() => setOpen(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert severity="success" variant="filled">
          Profile saved successfully! Redirecting...
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default UserProfile;

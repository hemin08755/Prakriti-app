// src/pages/FollowUps.js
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
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import DoneIcon from "@mui/icons-material/Done";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";

const FollowUps = () => {
  const [note, setNote] = useState("");
  const [date, setDate] = useState(null);
  const [reminder, setReminder] = useState(null);

  const handleAdd = () => {
    if (note && date) {
      setReminder({ note, date });
      setNote("");
      setDate(null);
    }
  };

  const handleDone = () => setReminder(null);

  const daysLeft = reminder
    ? Math.ceil(
        (new Date(reminder.date).setHours(0, 0, 0, 0) -
          new Date().setHours(0, 0, 0, 0)) /
          (1000 * 60 * 60 * 24)
      )
    : 0;

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #e8f5e9, #e3f2fd, #fffde7)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        p: 2,
      }}
    >
      <Card
        sx={{
          width: "100%",
          maxWidth: 400,
          borderRadius: 4,
          boxShadow: "0px 6px 20px rgba(0,0,0,0.15)",
          backdropFilter: "blur(10px)",
          background: "rgba(255, 255, 255, 0.9)",
          textAlign: "center",
          p: 2,
        }}
      >
        <CardContent>
          <Typography
            variant="h5"
            sx={{
              fontWeight: 700,
              color: "#0d47a1",
              mb: 1,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: 1,
            }}
          >
            📅 Follow-Up Tracker
          </Typography>

          <Typography
            variant="body2"
            sx={{ mb: 3, color: "text.secondary", fontSize: "0.9rem" }}
          >
             Track your Ayurvedic journey 🌿
          </Typography>

          <Stack spacing={2}>
            <TextField
              placeholder="Enter follow-up note..."
              variant="outlined"
              size="small"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              fullWidth
            />

            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DatePicker
                label="mm - dd - yyyy"
                value={date}
                onChange={(newDate) => setDate(newDate)}
                slots={{
                  openPickerIcon: CalendarMonthIcon,
                }}
                slotProps={{
                  textField: { size: "small", fullWidth: true },
                }}
              />
            </LocalizationProvider>

            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={handleAdd}
              disabled={!note || !date}
              sx={{
                backgroundColor: "#1565c0",
                "&:hover": { backgroundColor: "#0d47a1" },
                textTransform: "none",
                fontWeight: 600,
                py: 1,
                borderRadius: 2,
                boxShadow: "0px 4px 10px rgba(21,101,192,0.4)",
              }}
            >
              Add Reminder
            </Button>
          </Stack>

          {reminder && (
            <>
              <Divider sx={{ my: 3 }} />
              <Typography variant="h6" sx={{ mb: 1 }}>
                {reminder.note}
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: "text.secondary", mb: 2 }}
              >
                Next Reminder:{" "}
                {new Date(reminder.date).toLocaleDateString()} (
                {daysLeft > 0 ? `${daysLeft} days left` : "Today!"})
              </Typography>

              <Button
                variant="contained"
                color="success"
                startIcon={<DoneIcon />}
                onClick={handleDone}
                sx={{
                  textTransform: "none",
                  fontWeight: 600,
                  borderRadius: 2,
                  px: 3,
                }}
              >
                Mark as Done
              </Button>
            </>
          )}
        </CardContent>
      </Card>
    </Box>
  );
};

export default FollowUps;

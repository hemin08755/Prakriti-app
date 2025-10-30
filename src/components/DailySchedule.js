import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Stack,
  Divider,
  Button,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

const DailySchedule = () => {
  const [prakriti, setPrakriti] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const type = localStorage.getItem("prakritiType");
    if (type) {
      setPrakriti(type);
    } else {
      navigate("/dashboard/quiz"); // ✅ ensures routing stays inside dashboard
    }
  }, [navigate]);

  const schedules = {
    vata: [
      { time: "6:00 AM", activity: "Wake up and drink warm lemon water" },
      { time: "7:00 AM", activity: "Gentle yoga or meditation" },
      { time: "8:00 AM", activity: "Breakfast: Warm porridge or soup" },
      { time: "12:30 PM", activity: "Lunch: Cooked vegetables, rice, and ghee" },
      { time: "4:00 PM", activity: "Herbal tea or light snacks" },
      { time: "7:30 PM", activity: "Dinner: Light khichdi or soup" },
      { time: "10:00 PM", activity: "Sleep early — keep routine calm" },
    ],
    pitta: [
      { time: "6:00 AM", activity: "Wake up, drink cool aloe or mint water" },
      { time: "7:30 AM", activity: "Gentle yoga — avoid overheating" },
      { time: "8:00 AM", activity: "Breakfast: Fruits or oats with milk" },
      { time: "12:30 PM", activity: "Lunch: Cooling foods — cucumber, rice, ghee" },
      { time: "4:30 PM", activity: "Coconut water or fruit snack" },
      { time: "7:30 PM", activity: "Dinner: Steamed vegetables, light grains" },
      { time: "10:00 PM", activity: "Sleep in a cool environment" },
    ],
    kapha: [
      { time: "5:30 AM", activity: "Wake up early and drink warm lemon water" },
      { time: "6:00 AM", activity: "Energetic yoga or walk" },
      { time: "8:00 AM", activity: "Breakfast: Light grains, herbal tea" },
      { time: "12:30 PM", activity: "Lunch: Light meal with spices" },
      { time: "4:00 PM", activity: "Herbal tea (ginger, cinnamon)" },
      { time: "7:00 PM", activity: "Dinner: Light soup, avoid heavy food" },
      { time: "10:00 PM", activity: "Sleep early, avoid late eating" },
    ],
  };

  const schedule = schedules[prakriti] || [];

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #E8F5E9, #E3F2FD)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        p: 3,
      }}
    >
      <Card sx={{ maxWidth: 600, width: "100%", boxShadow: 5, borderRadius: 3 }}>
        <CardContent>
          <Typography
            variant="h5"
            textAlign="center"
            fontWeight={600}
            color="primary"
            gutterBottom
          >
            🕒 Daily Schedule for {prakriti?.toUpperCase() || "Your Prakriti"}
          </Typography>

          <Stack spacing={2} sx={{ mt: 2 }}>
            {schedule.map((item, index) => (
              <Box key={index}>
                <Typography fontWeight={600}>{item.time}</Typography>
                <Typography color="text.secondary">{item.activity}</Typography>
                {index < schedule.length - 1 && <Divider sx={{ my: 1 }} />}
              </Box>
            ))}
          </Stack>

          {/* ✅ Button to go to FollowUps (inside dashboard) */}
          <Button
            variant="contained"
            color="primary"
            fullWidth
            sx={{ mt: 3, borderRadius: 2, py: 1.2 }}
            onClick={() => navigate("/dashboard/followups")}
          >
            Continue to Follow-Ups
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
};

export default DailySchedule;

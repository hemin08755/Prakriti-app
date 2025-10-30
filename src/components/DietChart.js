import React, { useEffect, useState } from "react";
import { Box, Typography, Card, CardContent, Button, Stack } from "@mui/material";
import { useNavigate } from "react-router-dom";

const DietChart = () => {
  const [prakriti, setPrakriti] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const type = localStorage.getItem("prakritiType");
    if (type) {
      setPrakriti(type);
    } else {
      // ✅ Stay inside Dashboard routes
      navigate("/dashboard/quiz");
    }
  }, [navigate]);

  const diets = {
    vata: {
      title: "🌿 Vata Balancing Diet",
      description:
        "Vata individuals should focus on warm, nourishing, and grounding foods to balance dryness and coldness.",
      items: [
        "🥣 Warm soups and stews",
        "🥛 Warm milk with turmeric",
        "🍠 Cooked vegetables like carrots and sweet potatoes",
        "🥥 Healthy fats (ghee, coconut oil)",
        "🚫 Avoid raw foods and cold drinks",
      ],
      color: "#FFF8E1",
    },
    pitta: {
      title: "🔥 Pitta Balancing Diet",
      description:
        "Pitta individuals should consume cooling, calming, and non-spicy foods to balance heat and acidity.",
      items: [
        "🍉 Cooling fruits like melons and cucumbers",
        "🥗 Fresh salads and steamed vegetables",
        "🥛 Dairy like ghee and milk (in moderation)",
        "🍚 Rice, barley, oats",
        "🚫 Avoid spicy, fried, or fermented foods",
      ],
      color: "#E3F2FD",
    },
    kapha: {
      title: "💧 Kapha Balancing Diet",
      description:
        "Kapha individuals should prefer light, dry, and warm foods to balance heaviness and sluggish digestion.",
      items: [
        "🥗 Light meals with more vegetables",
        "🌶️ Spices like ginger, black pepper, turmeric",
        "🍋 Warm lemon water in the morning",
        "🍎 Apples, pears, pomegranates",
        "🚫 Avoid sweets, dairy, and fried foods",
      ],
      color: "#E8F5E9",
    },
  };

  const diet = diets[prakriti] || {};

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: `linear-gradient(135deg, ${diet.color || "#E0F7FA"} 0%, #FFFFFF 100%)`,
        p: 3,
      }}
    >
      <Card
        sx={{
          maxWidth: 550,
          width: "100%",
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
            color="primary"
            gutterBottom
          >
            {diet.title || "🥗 Diet Chart"}
          </Typography>

          <Typography
            variant="body1"
            textAlign="center"
            color="text.secondary"
            sx={{ mt: 1, mb: 3 }}
          >
            {diet.description || "Your personalized diet plan will appear here."}
          </Typography>

          <Stack spacing={1.5}>
            {diet.items?.map((item, index) => (
              <Typography key={index} sx={{ fontSize: "1rem" }}>
                {item}
              </Typography>
            ))}
          </Stack>

          {/* ✅ Fixed route and button styling */}
          <Button
            variant="contained"
            fullWidth
            sx={{
              mt: 3,
              borderRadius: 2,
              textTransform: "none",
              fontWeight: 600,
              py: 1.2,
            }}
            onClick={() => navigate("/dashboard/schedule")}
          >
            View Daily Schedule
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
};

export default DietChart;

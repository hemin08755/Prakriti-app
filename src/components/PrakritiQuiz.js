import React, { useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Stack,
  LinearProgress,
  Snackbar,
  Alert,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import questions from "../data/prakritiQuestions";

const PrakritiQuiz = () => {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleAnswer = (option) => {
    const newAnswers = [...answers, option];
    setAnswers(newAnswers);

    if (current < questions.length - 1) {
      setCurrent(current + 1);
    } else {
      const prakriti = calculatePrakriti(newAnswers);
      localStorage.setItem("prakritiType", prakriti);
      setOpen(true);

      // ✅ navigate correctly inside Dashboard
      setTimeout(() => {
        navigate("/dashboard/diet");
      }, 1500);
    }
  };

  const calculatePrakriti = (answers) => {
    const score = { vata: 0, pitta: 0, kapha: 0 };
    answers.forEach((a) => {
      if (score[a] !== undefined) score[a]++;
    });
    return Object.keys(score).reduce((a, b) => (score[a] > score[b] ? a : b));
  };

  const progress = ((current + 1) / questions.length) * 100;
  const q = questions[current];

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #E0F7FA, #B2EBF2)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: 2,
      }}
    >
      <Card
        sx={{
          maxWidth: 500,
          width: "100%",
          borderRadius: 3,
          boxShadow: "0 6px 16px rgba(0,0,0,0.1)",
          p: 2,
        }}
      >
        <CardContent>
          <Typography
            variant="h5"
            align="center"
            fontWeight={600}
            sx={{ color: "#00695C", mb: 2 }}
          >
            🌿 Prakriti Quiz
          </Typography>

          <LinearProgress
            variant="determinate"
            value={progress}
            sx={{
              height: 8,
              borderRadius: 4,
              mb: 3,
              backgroundColor: "#E0F2F1",
              "& .MuiLinearProgress-bar": { backgroundColor: "#00796B" },
            }}
          />

          <Typography
            variant="body2"
            align="center"
            sx={{ color: "#004D40", mb: 3 }}
          >
            Question {current + 1} of {questions.length}
          </Typography>

          <Typography
            variant="h6"
            sx={{
              mb: 2,
              textAlign: "center",
              fontWeight: 500,
              color: "#004D40",
            }}
          >
            {q.question}
          </Typography>

          <Stack spacing={2}>
            {q.options.map((opt, i) => (
              <Button
                key={i}
                variant="contained"
                onClick={() => handleAnswer(opt.type)}
                sx={{
                  textTransform: "none",
                  background: "linear-gradient(90deg, #00796B, #004D40)",
                  color: "#fff",
                  fontWeight: 500,
                  borderRadius: "10px",
                  py: 1.2,
                  "&:hover": {
                    background: "linear-gradient(90deg, #004D40, #00796B)",
                    transform: "scale(1.02)",
                  },
                  transition: "all 0.2s ease",
                }}
                fullWidth
              >
                {opt.text}
              </Button>
            ))}
          </Stack>
        </CardContent>
      </Card>

      {/* Snackbar after quiz completion */}
      <Snackbar
        open={open}
        autoHideDuration={1500}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert severity="success" variant="filled" sx={{ width: "100%" }}>
          Quiz completed! Redirecting to your Diet Chart...
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default PrakritiQuiz;

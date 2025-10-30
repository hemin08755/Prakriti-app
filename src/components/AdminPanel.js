import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Stack,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

const AdminPanel = () => {
  const [users, setUsers] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const navigate = useNavigate();

  // Load user data
  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("userProfile"));
    const prakritiType = localStorage.getItem("prakritiType");

    if (savedUser) {
      const data = [
        {
          name: savedUser.name,
          age: savedUser.age,
          health: savedUser.health,
          prakriti: prakritiType || "Not taken",
        },
      ];
      setUsers(data);
    }
  }, []);

  // Confirm delete
  const handleOpenDialog = (index) => {
    setSelectedIndex(index);
    setOpenDialog(true);
  };

  const handleConfirmDelete = () => {
    const updated = users.filter((_, i) => i !== selectedIndex);
    setUsers(updated);

    // 🔥 Remove from localStorage too
    localStorage.removeItem("userProfile");
    localStorage.removeItem("prakritiType");

    setOpenDialog(false);
    setSelectedIndex(null);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #E3F2FD, #E8F5E9)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        p: 3,
      }}
    >
      <Typography
        variant="h4"
        sx={{
          fontWeight: 600,
          mb: 3,
          color: "#1976D2",
          textAlign: "center",
        }}
      >
        🧑‍💻 Admin Panel — User Overview
      </Typography>

      <Card
        sx={{
          width: "100%",
          maxWidth: 900,
          boxShadow: 5,
          borderRadius: 3,
        }}
      >
        <CardContent>
          {users.length === 0 ? (
            <Typography textAlign="center" color="text.secondary">
              No user data found.
            </Typography>
          ) : (
            <TableContainer component={Paper} sx={{ borderRadius: 2 }}>
              <Table>
                <TableHead>
                  <TableRow sx={{ backgroundColor: "#1976D2" }}>
                    <TableCell sx={{ color: "white", fontWeight: 600 }}>
                      Name
                    </TableCell>
                    <TableCell sx={{ color: "white", fontWeight: 600 }}>
                      Age
                    </TableCell>
                    <TableCell sx={{ color: "white", fontWeight: 600 }}>
                      Health
                    </TableCell>
                    <TableCell sx={{ color: "white", fontWeight: 600 }}>
                      Prakriti
                    </TableCell>
                    <TableCell sx={{ color: "white", fontWeight: 600 }}>
                      Action
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {users.map((user, index) => (
                    <TableRow key={index}>
                      <TableCell>{user.name}</TableCell>
                      <TableCell>{user.age}</TableCell>
                      <TableCell>{user.health}</TableCell>
                      <TableCell sx={{ textTransform: "capitalize" }}>
                        {user.prakriti}
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="outlined"
                          color="error"
                          size="small"
                          onClick={() => handleOpenDialog(index)}
                        >
                          Delete
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}

          <Stack
            direction="row"
            justifyContent="center"
            spacing={2}
            sx={{ mt: 3 }}
          >
            <Button
              variant="contained"
              color="primary"
              onClick={() => navigate("/dashboard/followups")}
            >
              Back to Follow-Ups
            </Button>
          </Stack>
        </CardContent>
      </Card>

      {/* Delete Confirmation Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
        <DialogTitle>Confirm Permanent Delete</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to permanently delete this user’s data?  
            This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button
            onClick={handleConfirmDelete}
            color="error"
            variant="contained"
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default AdminPanel;

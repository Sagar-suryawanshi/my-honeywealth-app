import React from "react";
import { Box, Button, Typography, Paper } from "@mui/material";
import { useNavigate } from "react-router-dom";

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#f8f9fc",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        px: 2,
      }}
    >
      <Paper
        elevation={6}
        sx={{
          p: { xs: 3, sm: 5 },
          textAlign: "center",
          borderRadius: 4,
          width: "100%",
          maxWidth: 420,
          bgcolor: "#fff",
        }}
      >
        <Typography
          variant="h4"
          fontWeight={700}
          color="#1a237e"
          gutterBottom
        >
          💰 My HoneyWealth
        </Typography>

        <Typography variant="body1" color="text.secondary" mb={4}>
          Smart Financial Planning for Every Individual
        </Typography>

        <Button
          fullWidth
          variant="contained"
          size="large"
          sx={{ mb: 2, bgcolor: "#1a237e" }}
          onClick={() => navigate("/salaried")}
        >
          For Salaried Individuals
        </Button>

        <Button
          fullWidth
          variant="outlined"
          size="large"
          sx={{ mb: 2, color: "#1a237e", borderColor: "#1a237e" }}
          onClick={() => navigate("/business")}
        >
          For Business Persons
        </Button>

        <Button
          fullWidth
          variant="contained"
          color="success"
          size="large"
          onClick={() => navigate("/combined")}
        >
          Both (Salaried + Business)
        </Button>
      </Paper>
    </Box>
  );
};

export default HomePage;

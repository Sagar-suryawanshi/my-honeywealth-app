import React, { useState, useEffect } from "react";
import {
  Box,
  Button,
  Typography,
  Paper,
  Snackbar,
  Alert
} from "@mui/material";
import { motion, AnimatePresence } from "framer-motion";
import QuestionRenderer from "../Questions/QuestionRenderer";
import { db } from "../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

const DynamicForm = ({ title, questions }) => {
  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState({});
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const sections = Object.keys(questions);

  const handleChange = (name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNext = () => {
    if (activeStep < sections.length - 1) setActiveStep((p) => p + 1);
  };

  const handleBack = () => {
    if (activeStep > 0) setActiveStep((p) => p - 1);
  };

  const handleSubmit = async () => {
    try {
      await addDoc(collection(db, "salariedForms"), {
        ...formData,
        createdAt: serverTimestamp(),
      });
      setOpenSnackbar(true);
      setFormData({});
      setActiveStep(0);
    } catch (error) {
      console.error("❌ Error saving data:", error);
    }
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [activeStep]);

  const currentSection = sections[activeStep];
  const currentQuestions = questions[currentSection];

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#f8f9fc",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        py: 4,
        px: 2,
      }}
    >
      <Paper
        sx={{
          p: { xs: 3, sm: 4 },
          borderRadius: 3,
          width: "100%",
          maxWidth: 700,
          bgcolor: "#ffffff",
          boxShadow: 3,
        }}
      >
        {/* Title */}
        <Typography
          variant="h6"
          align="center"
          sx={{ color: "#1a237e", fontWeight: 700, mb: 1 }}
        >
          {title}
        </Typography>

        {/* Current Section */}
        <Typography
          align="center"
          variant="subtitle1"
          sx={{
            color: "#3949ab",
            fontWeight: 600,
            mb: 3,
          }}
        >
          {currentSection.charAt(0).toUpperCase() + currentSection.slice(1)}
        </Typography>

        {/* Animated Section Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStep}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4 }}
          >
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 2.5,
              }}
            >
              {currentQuestions.map((q) => (
                <Box
                  key={q.name}
                  sx={{
                    p: 2,
                    border: "1px solid #e0e0e0",
                    borderRadius: 2,
                    backgroundColor: "#fafafa",
                    transition: "0.3s",
                    "&:hover": {
                      boxShadow: 2,
                      backgroundColor: "#fff",
                    },
                  }}
                >
                  <QuestionRenderer
                    question={q}
                    value={formData[q.name]}
                    onChange={handleChange}
                  />
                </Box>
              ))}
            </Box>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Buttons */}
        <Box
          sx={{
            mt: 4,
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            justifyContent: "space-between",
            gap: 2,
          }}
        >
          <Button
            disabled={activeStep === 0}
            onClick={handleBack}
            variant="outlined"
            sx={{
              flex: 1,
              borderColor: "#1a237e",
              color: "#1a237e",
              textTransform: "none",
              fontWeight: 600,
            }}
          >
            Back
          </Button>

          {activeStep === sections.length - 1 ? (
            <Button
              variant="contained"
              sx={{
                flex: 1,
                bgcolor: "#1a237e",
                textTransform: "none",
                fontWeight: 600,
                "&:hover": { bgcolor: "#0f155e" },
              }}
              onClick={handleSubmit}
            >
              Submit
            </Button>
          ) : (
            <Button
              variant="contained"
              sx={{
                flex: 1,
                bgcolor: "#1a237e",
                textTransform: "none",
                fontWeight: 600,
                "&:hover": { bgcolor: "#0f155e" },
              }}
              onClick={handleNext}
            >
              Next
            </Button>
          )}
        </Box>

        {/* Success Snackbar */}
        <Snackbar
          open={openSnackbar}
          autoHideDuration={3000}
          onClose={() => setOpenSnackbar(false)}
          anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        >
          <Alert severity="success" sx={{ width: "100%" }}>
            ✅ Data saved successfully!
          </Alert>
        </Snackbar>
      </Paper>
    </Box>
  );
};

export default DynamicForm;

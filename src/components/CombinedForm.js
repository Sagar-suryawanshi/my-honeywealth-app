import React from "react";
import { Box, Typography } from "@mui/material";

const CombinedForm = () => {
  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" gutterBottom>
        🔗 Combined (Salaried + Business) Form
      </Typography>
      <Typography variant="body1">
        (येथे दोन्ही प्रकारच्या questions एकत्र येतील)
      </Typography>
    </Box>
  );
};

export default CombinedForm;

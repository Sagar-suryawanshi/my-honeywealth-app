import React from "react";
import {
  TextField,
  MenuItem,
  RadioGroup,
  FormControlLabel,
  Radio,
  FormLabel,
  Box,
} from "@mui/material";
import { SchemaTypes } from "../constants/schemaTypes";

const QuestionRenderer = ({ question, value, onChange }) => {
  const handleChange = (e) => {
    onChange(question.name, e.target.value);
  };

  switch (question.type) {
    case SchemaTypes.TEXT:
      return (
        <TextField
          fullWidth
          label={question.label}
          value={value || ""}
          onChange={handleChange}
          variant="outlined"
          size="small"
        />
      );

    case SchemaTypes.NUMBER:
      return (
        <TextField
          fullWidth
          label={question.label}
          type="number"
          value={value || ""}
          onChange={handleChange}
          variant="outlined"
          size="small"
        />
      );

    case SchemaTypes.TEXTAREA:
      return (
        <TextField
          fullWidth
          label={question.label}
          multiline
          minRows={3}
          value={value || ""}
          onChange={handleChange}
          variant="outlined"
        />
      );

    case SchemaTypes.DROPDOWN:
      return (
        <TextField
          select
          fullWidth
          label={question.label}
          value={value || ""}
          onChange={handleChange}
          variant="outlined"
          size="small"
        >
          {question.options.map((option) => (
            <MenuItem key={option} value={option}>
              {option}
            </MenuItem>
          ))}
        </TextField>
      );

    case SchemaTypes.RADIO:
      return (
        <Box>
          <FormLabel component="legend">{question.label}</FormLabel>
          <RadioGroup
            row
            value={value || ""}
            onChange={handleChange}
            name={question.name}
          >
            {question.options.map((option) => (
              <FormControlLabel
                key={option}
                value={option}
                control={<Radio />}
                label={option}
              />
            ))}
          </RadioGroup>
        </Box>
      );

    default:
      return null;
  }
};

export default QuestionRenderer;

import React from "react";
import { AppBar, Toolbar, Typography, Box, IconButton } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import logo from "../assets/HoneyWealth_finmart.png.png";

const Header = () => {
  return (
    <AppBar
      position="sticky"
      color="default"
      sx={{
        backgroundColor: "#ffffff",
        borderBottom: "1px solid #e0e0e0",
        boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
        px: { xs: 2, sm: 4 },
      }}
    >
      <Toolbar
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          minHeight: { xs: 60, sm: 75 },
        }}
      >
        {/* Left: Logo + Title */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: { xs: 1, sm: 2 },
          }}
        >
          <img
            src={logo}
            alt="HoneyWealth Logo"
            style={{
              height: 55,
              width: 55,
              objectFit: "contain",
            }}
          />
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
              color: "#1a237e",
              fontFamily: "Poppins, sans-serif",
              fontSize: { xs: "1rem", sm: "1.4rem" },
            }}
          >
            HoneyWealth
          </Typography>
        </Box>

        {/* Right (future navigation placeholder) */}
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <IconButton
            edge="end"
            sx={{
              color: "#1a237e",
              display: { xs: "flex", md: "none" }, // visible only on mobile
            }}
          >
            <MenuIcon />
          </IconButton>
          <Box
            sx={{
              display: { xs: "none", md: "flex" }, // visible only on desktop
              gap: 3,
              alignItems: "center",
            }}
          >
            <Typography
              variant="body1"
              sx={{
                cursor: "pointer",
                color: "#1a237e",
                fontWeight: 500,
                "&:hover": { color: "#3949ab" },
              }}
            >
              Home
            </Typography>
            <Typography
              variant="body1"
              sx={{
                cursor: "pointer",
                color: "#1a237e",
                fontWeight: 500,
                "&:hover": { color: "#3949ab" },
              }}
            >
              About
            </Typography>
            <Typography
              variant="body1"
              sx={{
                cursor: "pointer",
                color: "#1a237e",
                fontWeight: 500,
                "&:hover": { color: "#3949ab" },
              }}
            >
              Contact
            </Typography>
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;

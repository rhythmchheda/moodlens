import React from "react";
import { Card, CardContent, Typography } from "@mui/material";
import { motion } from "framer-motion";

const EmotionCard = ({ emotion }) => (
  <motion.div
    key={emotion}
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
  >
    <Card sx={{ mt: 3, p: 2, textAlign: "center", borderRadius: 3 }}>
      <CardContent>
        <Typography variant="h6">Current Emotion</Typography>
        <Typography variant="h4" sx={{ mt: 1 }}>
          {emotion || "Detecting..."}
        </Typography>
      </CardContent>
    </Card>
  </motion.div>
);

export default EmotionCard;

import React, { useRef, useEffect, useState } from "react";
import Webcam from "react-webcam";
import api from "../api/api";

const WebcamFeed = ({ onEmotionDetected, detectionPaused, setDetectionPaused }) => {
  const webcamRef = useRef(null);

  useEffect(() => {
    if (detectionPaused) return; // Skip if paused

    const captureFrame = async () => {
      if (webcamRef.current) {
        const img = webcamRef.current.getScreenshot();
        if (img) {
          try {
            const res = await api.post("/detect", { image: img });
            const emotion = res.data.emotion;

            onEmotionDetected(emotion);

            // Pause detection for 5 seconds
            setDetectionPaused(true);
            setTimeout(() => setDetectionPaused(false), 5000);
          } catch (err) {
            console.error("Error detecting emotion:", err);
          }
        }
      }
    };

    const interval = setInterval(captureFrame, 1000);
    return () => clearInterval(interval);
  }, [detectionPaused, onEmotionDetected, setDetectionPaused]);

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <Webcam ref={webcamRef} screenshotFormat="image/jpeg" width={480} />
      {detectionPaused && (
        <p style={{ marginTop: 10, color: "#888" }}>⏳ Paused… reading suggestions</p>
      )}
    </div>
  );
};

export default WebcamFeed;

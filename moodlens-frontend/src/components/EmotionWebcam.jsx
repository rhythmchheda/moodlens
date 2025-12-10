import React, { useRef, useState } from "react";
import Webcam from "react-webcam";
import { Button } from "@mui/material";

function EmotionWebcam({ onEmotionDetected, accent }) {
  const webcamRef = useRef(null);
  const [active, setActive] = useState(true);

  const captureEmotion = async () => {
    const imageSrc = webcamRef.current.getScreenshot();

    if (!imageSrc) {
      alert("Failed to capture image");
      return;
    }

    // Convert base64 → Blob
    const res = await fetch(imageSrc);
    const blob = await res.blob();
    const jpegBlob = blob.slice(0, blob.size, "image/jpeg");

    console.log("Sending blob:", jpegBlob);

    await onEmotionDetected(jpegBlob);
    setActive(false);
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      {active ? (
        <>
          <Webcam
            ref={webcamRef}
            screenshotFormat="image/jpeg"
            width={460}
            style={{ borderRadius: "15px", border: `3px solid ${accent}` }}
          />
          <Button
            variant="contained"
            style={{ backgroundColor: accent, marginTop: 15 }}
            onClick={captureEmotion}
          >
            Capture Emotion
          </Button>
        </>
      ) : (
        <Button
          variant="outlined"
          style={{ borderColor: accent, color: accent }}
          onClick={() => setActive(true)}
        >
          Check Emotion Again
        </Button>
      )}
    </div>
  );
}

export default EmotionWebcam;

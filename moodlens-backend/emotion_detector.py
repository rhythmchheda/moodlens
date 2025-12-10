from deepface import DeepFace
from utils.image_utils import decode_base64_image

def analyze_emotion(base64_image: str) -> str:
    try:
        img = decode_base64_image(base64_image)
        result = DeepFace.analyze(img, actions=["emotion"], enforce_detection=False)
        if isinstance(result, list):
            result = result[0]
        return result.get("dominant_emotion", "neutral").capitalize()
    except Exception as e:
        print("[EmotionDetector] Error:", e)
        return "Neutral"

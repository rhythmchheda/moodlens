import base64
import cv2
import numpy as np


def decode_base64_image(base64_string: str):
    """
    Convert base64 image string from frontend into a NumPy OpenCV image.
    Returns OpenCV BGR image.
    """
    try:
        # base64 strings look like: 'data:image/jpeg;base64,<encoded>'
        header, encoded = base64_string.split(",", 1)
        data = base64.b64decode(encoded)
        np_arr = np.frombuffer(data, np.uint8)
        img = cv2.imdecode(np_arr, cv2.IMREAD_COLOR)

        return img
    except Exception as e:
        print(f"[ImageUtils] Error decoding base64 image: {e}")
        return None

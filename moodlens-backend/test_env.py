from dotenv import load_dotenv
import os

load_dotenv()

print("ID:", os.getenv("SPOTIFY_CLIENT_ID"))
print("SECRET:", os.getenv("SPOTIFY_CLIENT_SECRET"))

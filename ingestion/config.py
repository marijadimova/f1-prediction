import os
from dotenv import load_dotenv

load_dotenv()

DATABASE_URL = os.getenv("DATABASE_URL")
FASTF1_CACHE_DIR = "./cache"
SEASONS = [2021, 2022, 2023, 2024]

os.makedirs(FASTF1_CACHE_DIR, exist_ok=True)
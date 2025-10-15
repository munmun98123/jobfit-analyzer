from fastapi import FastAPI, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
import datetime
from horoscope_data import ZODIAC_DATA

app = FastAPI()

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # Allows the React frontend to connect
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Welcome to the JobFit Analyzer API"}


def get_zodiac_sign(day: int, month: int):
    if month == 1:
        return "Capricorn" if day < 20 else "Aquarius"
    elif month == 2:
        return "Aquarius" if day < 19 else "Pisces"
    elif month == 3:
        return "Pisces" if day < 21 else "Aries"
    elif month == 4:
        return "Aries" if day < 20 else "Taurus"
    elif month == 5:
        return "Taurus" if day < 21 else "Gemini"
    elif month == 6:
        return "Gemini" if day < 22 else "Cancer"
    elif month == 7:
        return "Cancer" if day < 23 else "Leo"
    elif month == 8:
        return "Leo" if day < 23 else "Virgo"
    elif month == 9:
        return "Virgo" if day < 23 else "Libra"
    elif month == 10:
        return "Libra" if day < 24 else "Scorpio"
    elif month == 11:
        return "Scorpio" if day < 22 else "Sagittarius"
    elif month == 12:
        return "Sagittarius" if day < 22 else "Capricorn"

@app.post("/analyze")
async def analyze_resume(
    job_url: str = Form(...),
    dob: str = Form(...), # Date of Birth
    resume_file: UploadFile = File(...)
):
    # 1. Horoscope Analysis
    try:
        birth_date = datetime.datetime.strptime(dob, "%Y-%m-%d").date()
        sign = get_zodiac_sign(birth_date.day, birth_date.month)
        horoscope_analysis = ZODIAC_DATA.get(sign, {})
    except (ValueError, TypeError):
        horoscope_analysis = {"error": "Invalid date format. Please use YYYY-MM-DD."}

    # Placeholder for other analyses
    job_analysis = {"message": "Job analysis not yet implemented."}
    resume_analysis = {"message": "Resume analysis not yet implemented."}
    culture_analysis = {"message": "Culture analysis not yet implemented."}

    return {
        "horoscope_analysis": horoscope_analysis,
        "job_analysis": job_analysis,
        "resume_analysis": resume_analysis,
        "culture_analysis": culture_analysis,
    }


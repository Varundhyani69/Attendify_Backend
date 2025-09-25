from fastapi import FastAPI, UploadFile, Form
import tempfile
import shutil
from utils.face_utils import mock_attendance, mock_engagement

app = FastAPI()

@app.post("/attendance")
async def attendance(image: UploadFile, classroom: str = Form(...)):
    # Save uploaded file temporarily
    tmp = tempfile.NamedTemporaryFile(delete=False, suffix=".jpg")
    with open(tmp.name, "wb") as buffer:
        shutil.copyfileobj(image.file, buffer)

    print(f"📸 Received attendance photo for {classroom}: {tmp.name}")

    # For now: mock
    result = mock_attendance()
    return result

@app.post("/engagement")
async def engagement(image: UploadFile, classroom: str = Form(...)):
    tmp = tempfile.NamedTemporaryFile(delete=False, suffix=".jpg")
    with open(tmp.name, "wb") as buffer:
        shutil.copyfileobj(image.file, buffer)

    print(f"👀 Received engagement photo for {classroom}: {tmp.name}")

    result = mock_engagement()
    return result

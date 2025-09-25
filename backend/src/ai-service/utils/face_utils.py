import random

def mock_attendance():
    return {
        "faces_detected": 5,
        "matched_students": [
            {"student_id": "1", "confidence": 0.95},
            {"student_id": "2", "confidence": 0.92},
            {"student_id": "3", "confidence": 0.90},
        ]
    }

def mock_engagement():
    return {
        "average_attention": random.randint(60, 90)
    }

import os
from PIL import Image
from fastapi import UploadFile
from app.core.config import settings
import uuid
from pathlib import Path

def save_uploaded_image(file: UploadFile, subfolder: str = "food_items") -> str:
    """
    Save uploaded image and return the URL
    """
    # Create upload directory if it doesn't exist
    upload_dir = Path(settings.UPLOAD_DIR) / subfolder
    upload_dir.mkdir(parents=True, exist_ok=True)
    
    # Generate unique filename
    file_extension = file.filename.split('.')[-1] if '.' in file.filename else 'jpg'
    filename = f"{uuid.uuid4()}.{file_extension}"
    file_path = upload_dir / filename
    
    # Save file
    with open(file_path, "wb") as buffer:
        content = file.file.read()
        buffer.write(content)
    
    # Resize image if needed (optional)
    try:
        img = Image.open(file_path)
        img.thumbnail((800, 800))
        img.save(file_path)
    except Exception as e:
        print(f"Error resizing image: {e}")
    
    # Return relative URL
    return f"/uploads/{subfolder}/{filename}"

def delete_image(image_url: str):
    """
    Delete an image file
    """
    if image_url.startswith("/uploads/"):
        file_path = Path(settings.UPLOAD_DIR) / image_url.replace("/uploads/", "")
        if file_path.exists():
            file_path.unlink()


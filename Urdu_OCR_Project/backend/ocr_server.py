import os
import shutil
import uvicorn
from fastapi import FastAPI, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image
import warnings

# Suppress warnings
warnings.filterwarnings("ignore")

app = FastAPI(title="Urdu OCR Backend")

# Allow CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

MODEL_PATH = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "urdu_model_best.mlmodel"))

@app.get("/")
def home():
    return {"status": "Online", "model_path": MODEL_PATH, "model_found": os.path.exists(MODEL_PATH)}

@app.post("/ocr/")
async def ocr_endpoint(file: UploadFile = File(...)):
    # Save temp file
    temp_filename = f"temp_{file.filename}"
    temp_path = os.path.abspath(temp_filename)
    
    try:
        with open(temp_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
            
        print(f"Received file: {temp_path}")
        
        # INFERENCE LOGIC
        extracted_text = ""
        status_msg = "Success"
        
        if os.path.exists(MODEL_PATH):
            try:
                # Try importing Kraken (Linux/WSL preferred)
                import kraken.lib.models as models
                from kraken.rpred import rpred
                
                print("Loading Kraken model...")
                model = models.load_any(MODEL_PATH)
                im = Image.open(temp_path)
                
                print("Running inference...")
                # Simple prediction loop
                pred = rpred(model, im)
                message = ""
                for record in pred:
                    message += record.prediction
                extracted_text = message
                
            except ImportError:
                extracted_text = "Error: 'kraken' library not installed on this machine.\nUrdu OCR requires: pip install kraken"
                # Fallback to Tesseract if available for demo
                try:
                    import pytesseract
                    extracted_text += "\n\n--- Fallback: Tesseract OCR ---\n"
                    extracted_text += pytesseract.image_to_string(Image.open(temp_path), lang='urd')
                except:
                    pass
            except Exception as e:
                extracted_text = f"Inference Error: {str(e)}"
        else:
            extracted_text = "⚠️ MODEL NOT FOUND ⚠️\n\n"
            extracted_text += f"Expected model at: {MODEL_PATH}\n\n"
            extracted_text += "INSTRUCTIONS:\n"
            extracted_text += "1. Complete the training in Google Colab.\n"
            extracted_text += "2. Download 'urdu_model_best.mlmodel'.\n"
            extracted_text += "3. Place it in the 'Urdu_OCR_Project' folder.\n\n"
            
            # Tesseract Fallback check
            try:
                import pytesseract
                extracted_text += "Since the model is missing, here is what Tesseract sees (Generic Model):\n"
                extracted_text += "------------------------------------------------------------------\n"
                extracted_text += pytesseract.image_to_string(Image.open(temp_path), lang='urd')
            except ImportError:
                extracted_text += "(Tesseract not installed for fallback demo)"
            except Exception as e:
                extracted_text += f"(Tesseract error: {e})"
                
        return {"text": extracted_text, "status": status_msg}
        
    except Exception as e:
        return {"text": "", "status": f"Server Error: {str(e)}"}
    finally:
        if os.path.exists(temp_path):
            os.remove(temp_path)

if __name__ == "__main__":
    print("Starting OCR Server on http://localhost:8000")
    uvicorn.run(app, host="0.0.0.0", port=8000)

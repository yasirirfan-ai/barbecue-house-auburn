# How to Run the OCR Demo

To see the OCR in action locally, you need to run the Python backend and open the HTML frontend.

## Prerequisites
1.  Python installed.
2.  (Optional) `tesseract-ocr` installed on Windows if you want the fallback demo to work without the Colab result.

## Step 1: Install Dependencies
Open a terminal in `Urdu_OCR_Project/backend/` and run:
```bash
pip install -r requirements.txt
```

## Step 2: Start the Backend Server
In the same terminal:
```bash
python ocr_server.py
```
You should see: `Starting OCR Server on http://localhost:8000`

## Step 3: Open the Frontend
1.  Go to `Urdu_OCR_Project/frontend/` folder.
2.  Double-click `index.html`. It will open in your browser.

## Step 4: Test
1.  Upload a scanned image.
2.  Click "Extract Text".

*Note: If you haven't put `urdu_model_best.mlmodel` in the `Urdu_OCR_Project` root yet, it will use Tesseract (if available) or show a demo message.*

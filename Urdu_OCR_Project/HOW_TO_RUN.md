# How to Run the Urdu OCR Pipeline

Since we are using **Google Colab**, you need to upload the notebook and your data to the cloud.

## Step 1: Get the Notebook
1.  Locate the file `Urdu_OCR_Walkthrough.ipynb` generated in the artifacts directory.
2.  (Optional) Move it to your Desktop for easier access.

## Step 2: Open Google Colab
1.  Go to [colab.research.google.com](https://colab.research.google.com).
2.  Click **File > Upload Notebook**.
3.  Select `Urdu_OCR_Walkthrough.ipynb`.

## Step 3: Configure Runtime (Crucial)
OCR training requires a GPU.
1.  In Colab, go to **Runtime > Change runtime type**.
2.  Set **Hardware accelerator** to **GPU** (T4 GPU is standard for free tier).
3.  Click **Save**.

## Step 4: Upload Your Data
The notebook expects images in `./dataset/raw_images`.
1.  Click the **Folder icon** 📁 on the left sidebar in Colab.
2.  Right-click and create a folder named `dataset`.
3.  Inside `dataset`, create a folder named `raw_images`.
4.  Upload your scanned Urdu document images (JPG/PNG) into that `raw_images` folder.
    *   *Tip: Zip your images, upload the zip, and run `!unzip images.zip -d ./dataset/raw_images` in a code cell for speed.*

## Step 5: Execute the Pipeline
1.  Run the **Environment Setup** cell to install Kraken and Tesseract.
2.  Run the **Preprocessing** cells to binarize images.
3.  Run the **Segmentation** cell to cut lines.
4.  Run the **Bootstrapping** cell.
    *   *Watch this step.* It uses Tesseract to generate `.gt.txt` files.
    *   Once finished, verify in the file browser that you see `.gt.txt` files next to your line images.
5.  Run the **Training** cell.
    *   The `ketos train` command will start printing accuracy metrics.

## Step 6: Download Your Model
Once training is done (or stopped), download the `urdu_model_best.mlmodel` file that appears in the file browser. This is your trained OCR model!

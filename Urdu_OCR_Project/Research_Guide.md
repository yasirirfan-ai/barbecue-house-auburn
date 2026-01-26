# Research Guide: Robust Urdu OCR Strategy for Unaligned Data

## 1. The Core Problem: Line Segmentation & Ground Truth Mismatch
In "wild" OCR tasks, especially for non-Latin scripts like Urdu (Perso-Arabic), accurate line segmentation is the biggest hurdle.
- **Urdu Nastaliq** is diagonal and overlapping. Ascenders from line $N+1$ often cut into line $N$.
- **Legacy Datasets** usually provide full-page text (paragraphs) but not the coordinate boxes for each line.

This creates a **Alignment Gap**: You have the image, and you have the text, but you don't know *where* the text is on the image.

## 2. Theoretical Approach: Bootstrapping (Semi-Supervised)
We cannot train a modern recognition model (like Kraken/Calamari/TrOCR) directly on full pages with paragraph text easily. We need line-image + line-text pairs.

Our strategy is **Bootstrapping**:
1.  **Strict Segmentation**: Use a geometric baseline segmenter (Kraken's is excellent) to force-cut the image into lines.
2.  **Teacher-Student Loop**: Use a "Teacher" model (Tesseract `urd`, Google Vision API) to predict labels for these cuts.
3.  **Noise Reduction**: The Teacher will make mistakes. We assume the *majority* of characters are correct.
4.  **Specialization**: The "Student" (your new Kraken model) trains on this output. It learns the specific font, noise pattern, and layout of *your* documents, eventually outperforming the generic Teacher on your specific dataset.

## 3. Best Practices for High-Quality Results
1.  **Don't Trust the Teacher Blindly**:
    - **Filter by Confidence**: If Tesseract is unsure, discard the line.
    - **Filter by Length**: Discard lines with < 3 characters (usually noise artifacts).
    - **Normalization**: Urdu has many Unicode variants (e.g., Kaf/Keheh, Yeh/Alef Maksura). Normalize your text to a standard subset (NFC normalization) before training.

2.  **The "Gold Standard" Validation Set**:
    - You *cannot* evaluate your model's real performance using the pseudo-labels (that just measures how well you mimicked Tesseract).
    - **Action Item**: Manually correct 50-100 lines. This is your "Ground Truth". Use this set for the `--evaluation` argument in Kraken.
    - **Rule of Thumb**: A model with 5% Character Error Rate (CER) on a noisy training set but validated on a clean Gold set is better than a model with 1% CER on a noisy validation set.

3.  **Network Architecture**:
    - Use broader varying-height inputs. Urdu lines fluctuate in height.
    - Command flag: `--resize add` prevents distortion of tall ligatures, unlike `--resize both`.

## 4. Why Kraken?
- **Segmentation**: Its baseline segmenter is state-of-the-art for historic/cursive manuscripts.
- **Simplicity**: `ketos train` handles complex CTC loss setups automatically.
- **Unicode Support**: Unmatched support for bidirectional (BiDi) text handling compared to older engines.

## 5. Potential Pitfalls
- **Line Count Mismatch**: If you try to align paragraph text to image lines blindly, you will fail because segmenters often split one line into two or merge two lines. **Bootstrapping avoids this** by generating strictly 1:1 pairs based on the *image* reality, not the *text* expectation.

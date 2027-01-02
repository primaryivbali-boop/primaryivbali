# Hero photo from the owner's picture. python3 -I foto.py SOURCE OUT_DIR
# Crop (drops the nurse's bag and the person who is not a patient), patch the food box corner with
# the countertop beside it, then adjust light and colour for the whole picture. Faces and bodies are not retouched.
import sys
from PIL import Image, ImageOps, ImageDraw, ImageFilter, ImageEnhance
im = ImageOps.exif_transpose(Image.open(sys.argv[1])).convert("RGB").crop((0, 215, 748, 1150))
mask = Image.new("L", im.size, 0)
ImageDraw.Draw(mask).polygon([(0, 872), (30, 851), (59, 853), (79, 900), (72, 935), (0, 935)], fill=255)
im.paste(im.transform(im.size, Image.AFFINE, (1, 0, 80, 0, 1, 0)), (0, 0), mask.filter(ImageFilter.GaussianBlur(2)))
im = im.point([round(255 * (v / 255) ** 0.9) for v in range(256)] * 3)
r, g, b = im.split()
im = Image.merge("RGB", (r.point(lambda v: round(v * .985)), g, b.point(lambda v: min(255, round(v * 1.035)))))
im = ImageEnhance.Contrast(im).enhance(1.06)
im = ImageEnhance.Color(im).enhance(1.06)
im = im.filter(ImageFilter.UnsharpMask(radius=1.2, percent=60, threshold=3))
for w in (480, 748):
    im.resize((w, round(w * im.height / im.width)), Image.LANCZOS).save(f"{sys.argv[2]}/hero-villa-v1-{w}.webp", quality=82, method=6)

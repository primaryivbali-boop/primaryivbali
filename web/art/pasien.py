# Adds the owner's patient photos to the gallery.  python3 art/pasien.py FOLDER
# Only use photos the owner sent, of patients who agreed to be shown.
# Saving as a new WebP drops the hidden data phones store in a photo, including GPS location.
import json, pathlib, sys
from PIL import Image, ImageOps

web = pathlib.Path(__file__).parent.parent
out = web / "public/images/pasien"
out.mkdir(parents=True, exist_ok=True)
files = sorted(f for f in pathlib.Path(sys.argv[1]).iterdir() if f.is_file())
photos = json.loads((web / "data/patients.json").read_text())
for f in files:
    im = ImageOps.exif_transpose(Image.open(f)).convert("RGB")
    name = f"pasien-{len(photos) + 1:02d}.webp"
    ImageOps.fit(im, (600, 750), Image.LANCZOS, centering=(0.5, 0.4)).save(out / name, quality=80, method=6)
    photos.append({"file": name, "alt": "A patient during a Primary IV Bali visit"})
(web / "data/patients.json").write_text(json.dumps(photos, indent=1) + "\n")
print(len(photos), "photos in the gallery")

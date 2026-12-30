# Trims the rendered bags and saves the two sizes the site uses.
import pathlib
from PIL import Image
here = pathlib.Path(__file__).parent
for f in (here / "out").glob("infus-*.png"):
    im = Image.open(f).convert("RGBA")
    im = im.crop(im.getbbox())
    for w in (600, 1200):
        im.resize((w, round(im.height * w / im.width)), Image.LANCZOS).save(here.parent / "public/images" / f"{f.stem}-{w}.webp", quality=84, method=6)
    print(f.stem, im.size)

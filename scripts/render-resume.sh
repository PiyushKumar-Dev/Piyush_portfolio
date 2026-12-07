#!/bin/sh
# Re-render the on-site résumé preview after replacing public/resume.pdf.
# Needs poppler (pdftoppm) and Python Pillow. One WebP per page in src/assets/resume/.
set -e
cd "$(dirname "$0")/.."
rm -f src/assets/resume/page-*.webp /tmp/resume-page-*.png
pdftoppm -r 200 -png public/resume.pdf /tmp/resume-page
for f in /tmp/resume-page-*.png; do
  n=$(basename "$f" .png | sed "s/.*-//; s/^0*//")
  python3 -c "from PIL import Image; im=Image.open('$f').convert('RGB'); w=1400; im.resize((w, round(im.height*w/im.width)), Image.LANCZOS).save('src/assets/resume/page-$n.webp','WEBP',quality=72,method=6)"
done
ls src/assets/resume

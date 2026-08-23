#!/usr/bin/env bash
# Render resume.html to PDF (A4) and copy it into the site's public/ dir.
set -euo pipefail
cd "$(dirname "$0")"
CHROME="${CHROME:-google-chrome-stable}"
"$CHROME" --headless --disable-gpu --no-pdf-header-footer \
  --print-to-pdf="$PWD/Nitya_Shukla_Resume.pdf" \
  "file://$PWD/resume.html"
mkdir -p ../public
cp Nitya_Shukla_Resume.pdf ../public/
echo "built: resume/Nitya_Shukla_Resume.pdf (+ copied to public/)"

#!/usr/bin/env bash
# Render Nitya_Shukla_Resume.tex -> PDF with Tectonic and copy it into the site's public/ dir.
# The template (Jake Gutierrez) calls two pdfTeX-only primitives; the shim stubs them for XeTeX.
# resume.html is the old source and is no longer built.
set -euo pipefail
cd "$(dirname "$0")"
TECTONIC="${TECTONIC:-tectonic}"
out="$(mktemp -d)"
trap 'rm -rf "$out"' EXIT
printf '%s\n' '\def\pdfglyphtounicode#1#2{}' '\newcount\pdfgentounicode' \
  "\\input{$PWD/Nitya_Shukla_Resume.tex}" > "$out/Nitya_Shukla_Resume.tex"
"$TECTONIC" --outdir "$out" "$out/Nitya_Shukla_Resume.tex"
cp "$out/Nitya_Shukla_Resume.pdf" Nitya_Shukla_Resume.pdf
mkdir -p ../public
cp Nitya_Shukla_Resume.pdf ../public/
# The outreach sender attaches this exact file; keep it current there too.
OUTREACH="$HOME/job-outreach/assets"
[ -d "$OUTREACH" ] && cp Nitya_Shukla_Resume.pdf "$OUTREACH/"
echo "built: resume/Nitya_Shukla_Resume.pdf (+ copied to public/ and ~/job-outreach/assets/)"

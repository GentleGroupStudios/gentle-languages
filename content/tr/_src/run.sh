#!/bin/sh
# regenerate tr content from _src and validate (plain node + the repo validator)
cd "$(dirname "$0")" && node gen.js || exit 1
cd ../../../scripts && npx tsx content/validate.ts --lang tr --quiet > /tmp/trval.txt 2>&1
grep -E "^ERROR|error\(s\)" /tmp/trval.txt | head -40

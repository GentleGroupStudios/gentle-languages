#!/bin/sh
# regenerate tr content from _src and validate
cd "$(dirname "$0")" && node gen.js || exit 1
cd ../../../scripts && npx tsx content/validate.ts --lang tr --quiet > /tmp/trval.txt 2>&1
grep -E "^ERROR|error\(s\)" /tmp/trval.txt | head -40
grep -c "WARNING" /tmp/trval.txt >/dev/null
cd ../content/tr && grep -rlP "[\x{0400}-\x{04FF}]" lessons grammar curriculum 2>/dev/null | head

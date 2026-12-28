#!/bin/bash
for f in "$@"; do echo "=== $f"; awk 'NR>24' "$f" | grep -v -E "^\s*(Download Options|PDF|\|\s*RTF|\|\s*XML|<<|Next Section)" ; done

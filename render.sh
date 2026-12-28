#!/bin/bash
# usage: render.sh path name
timeout 60 google-chrome --headless=new --no-sandbox --disable-gpu --virtual-time-budget=12000 --user-agent="Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0 Safari/537.36" --dump-dom "https://www.bec1.com$1" > "pages/$2.html" 2>/dev/null

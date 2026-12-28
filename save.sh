#!/bin/bash
f=$(ls -t /cursor/stores/user/grok-bot/agents/f7a65a7d-caf8-423d-a9ea-659e775d9580/assets/*.png | head -1); cp "$f" /workspace/comfrt-evidence/page-screenshots/$1.png && echo saved $1

#!/usr/bin/env bash
# Wrapper: see sync_check.py for options. Exit 0 = NO CHANGE, 10 = rebuilt (upload the printed file), 1 = error.
exec python3 "$(dirname "$0")/sync_check.py" "$@"

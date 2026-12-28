#!/bin/bash
# usage: seen.sh "keyword" [phone]
W=/workspace/patchwork/outreach/work
k=$(echo "$1" | tr 'A-Z' 'a-z')
grep -c -- "$k" $W/dedup.txt | sed "s/^/name:$k=/"
[ -n "$2" ] && { p=$(echo "$2"|tr -dc 0-9); grep -c "$p" $W/dedup-phones.txt | sed "s/^/phone:$p=/"; }

cd /home/box/Downloads
sleep 6
for i in $(seq 1 600); do ls | grep -q crdownload || { [ -e Photos-1-001.zip ] && break; }; sleep 2; done
sleep 1
mv Photos-1-001.zip "y$1_Photos-1-001.zip" && unzip -l "y$1_Photos-1-001.zip" | tail -1; ls -la "y$1_Photos-1-001.zip"

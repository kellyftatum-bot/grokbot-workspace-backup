# Overwatch workspace backup

Run these scripts locally on the shared computer. Time zone: America/Denver.

- `cleanup.sh --dry-run`: preview cleanup without changing anything.
- `cleanup.sh`: park loose root files older than 2 days in `/workspace/shared/temp`; move shared temporary files to `/workspace/shared/archive` after 7 days; delete archived files 30 days after archiving. Bot project folders, hidden root configuration, installers, symlinks, and nested Git repositories are protected.
- `backup.sh`: update exclusions, commit changes, and push to the private repository `kellyftatum-bot/grokbot-workspace-backup`. Restores missing rsync and locates gh in `/usr/local/bin` or `/usr/bin`. Never force-pushes.
- `registry-refresh.sh`: write the workspace inventory to `status/registry.json` and `status/registry.md`.
- `org-review.sh`: refresh the registry and write `status/org-review.md`.

The backup includes documents and code. Secrets, environments, caches, nested repositories, installers, videos, images, audio, model weights, and files larger than 5 MB are excluded to keep the GitHub backup manageable. `preflight.py` adds newly discovered exclusions to `/workspace/.gitignore`. Excluded files remain on the local computer.

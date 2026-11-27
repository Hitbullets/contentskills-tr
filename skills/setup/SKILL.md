---
name: setup
description: Set up the ContentSkills TR community fork on this computer. Triggers on "setup contentskills", "setup contentskills-tr", "setup Hitbullets/contentskills-tr", "install contentskills", and "set me up". The repository is https://github.com/Hitbullets/contentskills-tr.
allowed-tools: Bash, Read, Write, Glob
---

# Set up ContentSkills

ContentSkills TR is a community fork of **https://github.com/blotato/contentskills** at **https://github.com/Hitbullets/contentskills-tr**. It holds the local video pipeline and writing skills, with Turkish-aware content guidance and transcription. Use the fork when the user asks for ContentSkills TR; use upstream only when they explicitly ask for Blotato's repository.

1. Find the folder. If the current folder is the repository (it has `AGENTS.md` and `pipeline/setup.mjs`), use it.
   Otherwise look for `~/contentskills-tr`; if it is not there, clone it:
   `git clone https://github.com/Hitbullets/contentskills-tr ~/contentskills-tr`
2. Check the three tools and install what is missing (ask before installing): `node --version` (22 or newer),
   `ffmpeg -version`, `uv --version`.
3. In the folder, run `npm run setup`. It downloads the voice and video tools (about 1.5 GB) into `.tools/` and is safe
   to run again.
4. Run `npm run link` and open the address it prints: that is the dashboard.
5. Tell the user to open Claude Code in that folder for video work, and that they can now say things like
   "make a faceless video about …" or "edit this video".

The folder's `AGENTS.md` has the full instructions; read it before making a video.

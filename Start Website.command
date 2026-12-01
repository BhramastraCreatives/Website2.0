#!/bin/bash
# Double-click this file in Finder to start the site and open it in your browser.
# Close the Terminal window (or press Ctrl+C) to stop the server.

cd "$(dirname "$0")" || exit 1

# Finder doesn't always load your shell profile, so add the usual Node locations.
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
[ -s "$HOME/.nvm/nvm.sh" ] && . "$HOME/.nvm/nvm.sh"

if ! command -v npm >/dev/null 2>&1; then
  echo "Node.js isn't installed. Get it from https://nodejs.org (version 18 or newer), then try again."
  read -r -p "Press Enter to close."
  exit 1
fi

if [ ! -d node_modules ]; then
  echo "First run: installing dependencies..."
  npm install || { read -r -p "Install failed. Press Enter to close."; exit 1; }
fi

# --open launches the browser on whichever port Vite ends up using.
npm run dev -- --open

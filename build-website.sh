#!/bin/bash
set -e

# Function to restore directories on exit
cleanup() {
    echo "Restoring directory structure..."
    if [ -d "src/app/_admin" ]; then
        mv src/app/_admin src/app/admin
    fi
    if [ -d "src/app/_api" ]; then
        mv src/app/_api src/app/api
    fi
}

# Trap errors and exit
trap cleanup EXIT

echo "Preparing for Static Export..."

# Temporarily rename admin and api folders to exclude from build
if [ -d "src/app/admin" ]; then
    mv src/app/admin src/app/_admin
fi

if [ -d "src/app/api" ]; then
    mv src/app/api src/app/_api
fi

# Run the build
echo "Building static site..."
export IS_STATIC_EXPORT=true
npm run build

echo "Build successful! Site generated in 'out/' directory."

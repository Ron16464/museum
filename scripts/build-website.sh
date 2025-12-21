#!/bin/bash

# Navigate to project root
cd "$(dirname "$0")/.."

# Function to restore directories on exit (success or failure)
restore_dirs() {
    echo "Restoring directories..."
    if [ -d "src/app_hidden/api" ]; then
        mv src/app_hidden/api src/app/
    fi
    if [ -d "src/app_hidden/(admin)" ]; then
        mv src/app_hidden/\(admin\) src/app/
    fi
    rm -rf src/app_hidden
}

# Trap errors and exit signals to ensure restoration
trap restore_dirs EXIT

echo "Starting Static Site Generation..."

# Create a holding directory
mkdir -p src/app_hidden

# Move dynamic parts out of the app directory
if [ -d "src/app/api" ]; then
    mv src/app/api src/app_hidden/
fi
if [ -d "src/app/(admin)" ]; then
    mv src/app/\(admin\) src/app_hidden/
fi

# Run Next.js build with static export enabled
export IS_STATIC_EXPORT=true
npm run build

echo "Build complete. Static site is in the 'out' directory."

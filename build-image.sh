#!/bin/bash

# Build the image
echo "Building Docker image..."
docker build -t museum-website:latest .

# Check if build was successful
if [ $? -eq 0 ]; then
  echo "Build successful. Saving image to museum-website.tar..."
  # Save the image as a tar file (the "image file")
  docker save museum-website:latest > museum-website.tar
  echo "Done! You can now move museum-website.tar to your server and run 'docker load < museum-website.tar'"
else
  echo "Build failed. Please check the logs above."
  exit 1
fi

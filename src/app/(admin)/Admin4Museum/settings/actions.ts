"use server";

import { exec } from "child_process";
import { promisify } from "util";

const execAsync = promisify(exec);

export async function publishWebsite() {
  try {
    // Run the build script
    const { stdout, stderr } = await execAsync("/home/in10/museum-project/scripts/build-website.sh");
    console.log("Build Output:", stdout);
    if (stderr) console.error("Build Errors:", stderr);
    return { success: true, message: "Build started successfully. Check terminal for details." };
  } catch (error: any) {
    console.error("Build Failed:", error);
    return { success: false, message: error.message };
  }
}

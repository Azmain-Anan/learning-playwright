// export function log(message) {
//   console.log(`[${new Date().toISOString()}] ${message}`);
// }





import fs from "fs";
import path from "path";

// Create logs folder if it doesn't exist
const logsDir = path.join(process.cwd(), "logs");
if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir);
}

// Create a file name based on current date and time
const timestamp = new Date()
  .toISOString()
  .replace(/[:.]/g, "-"); // Replace invalid filename characters
const logFilePath = path.join(logsDir, `log-${timestamp}.txt`);

// Helper function to write logs to file
function writeLogToFile(message) {
  fs.appendFileSync(logFilePath, message + "\n", "utf8");
}

// Logging functions
export function logAction(message) {
  const logMsg = `[${new Date().toISOString()}] [ACTION] ${message}`;
  console.log(logMsg);
  writeLogToFile(logMsg);
}

export function logAssert(message) {
  const logMsg = `[${new Date().toISOString()}] [ASSERT] ${message}`;
  console.log(logMsg);
  writeLogToFile(logMsg);
}

export function logInfo(message) {
  const logMsg = `[${new Date().toISOString()}] [INFO] ${message}`;
  console.log(logMsg);
  writeLogToFile(logMsg);
}

export function logError(message) {
  const logMsg = `[${new Date().toISOString()}] [ERROR] ${message}`;
  console.error(logMsg);
  writeLogToFile(logMsg);
}

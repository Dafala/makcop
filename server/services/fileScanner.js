const fs = require("fs/promises");
const os = require("os");
const path = require("path");
const { execFile } = require("child_process");
const { promisify } = require("util");

const execute = promisify(execFile);

async function scanFile(buffer) {
  const scanner = process.env.CLAMSCAN_PATH;

  if (!scanner) {
    return {
      clean: false,
      unavailable: true
    };
  }

  let directory;

  try {
    directory = await fs.mkdtemp(
      path.join(os.tmpdir(), "datacop-scan-")
    );

    const file = path.join(directory, "document.pdf");

    await fs.writeFile(file, buffer, {
      mode: 0o600
    });

    await execute(scanner, [
      "--no-summary",
      ...(process.env.CLAMAV_DATABASE_PATH ? ["--database=" + process.env.CLAMAV_DATABASE_PATH] : []),
      "--",
      file
    ], {
      timeout: 60000,
      windowsHide: true,
      maxBuffer: 65536
    });

    return {
      clean: true,
      unavailable: false
    };

  } catch (error) {
    return {
      clean: false,
      unavailable: error.code !== 1
    };

  } finally {
    if (directory) {
      await fs.rm(directory, {
        recursive: true,
        force: true
      });
    }
  }
}

module.exports = { scanFile };

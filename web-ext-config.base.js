const { join } = require("path");

require("dotenv").config({ path: join(__dirname, ".env") });

module.exports = {
  run: {
    firefox: process.env.THUNDERBIRD_EXEC_PATH,
    firefoxProfile: process.env.THUNDERBIRD_PROFILE_PATH,
  },
  sourceDir: "dist/src",
  artifactsDir: join(__dirname, "dist"),
  build: {
    overwriteDest: true,
  },
};

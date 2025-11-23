const fs = require("fs");

if (!fs.existsSync("dist")) {
  fs.mkdirSync("dist");
}

fs.copyFileSync("server.js", "dist/server.js");
console.log("Build completed: dist/server.js created");

const path = require("node:path");

const resolveFilePaths = (fileNames) =>
  fileNames.map(fileName => path.resolve(fileName));

module.exports = { resolveFilePaths };

const { resolveFilePaths } = require("./src/files");
const { runTests } = require("./src/testrunner/runner");

const dispTestResults = (testResults) => {
  for (const passedTest of testResults.passed) {
    console.log(passedTest);
  }

  for (const failedTest of testResults.failed) {
    console.log(failedTest);
  }

  console.log(testResults.summary);
};

const main = async (args) => {
  const testFileNames = resolveFilePaths(args);
  const testResults = await runTests(testFileNames);

  dispTestResults(testResults);
};

main(process.argv.slice(2));

const { run } = require("node:test");
const { filterTestData, filterTestSummary } = require("./filters");

const isTestEvent = (event) => event.data.details.type === 'test';

const runTests = async (filePaths) => {
  const testResults = {
    passed: [],
    failed: [],
    summary: null,
  };

  const stream = run({ files: filePaths, concurrency: 4 });

  for await (const event of stream) {
    if (event.type === 'test:pass' && isTestEvent(event)) {
      testResults.passed.push(filterTestData(event));
    }

    if (event.type === 'test:fail' && isTestEvent(event)) {
      testResults.failed.push(filterTestData(event));
    }

    if (event.type === 'test:summary') {
      testResults.summary = filterTestSummary(event);
    }
  }

  return testResults;
};

module.exports = { runTests };

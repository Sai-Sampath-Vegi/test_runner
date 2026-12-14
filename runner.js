const { run } = require("node:test");
const path = require("node:path");

const isTestEvent = (event) => event.data.details.type === 'test';

const filterTestData = (event) => {
  const { type, data } = event;

  const name = data.name;
  const suiteName = data.classname || '';

  const line = data.line;
  const column = data.column;
  const file = data.file;
  const fileInfo = { line, column, file };

  return { type, name, suiteName, fileInfo };
};

const filterTestSummary = (event) => {
  const { data: { counts } } = event;
  return { type: 'test:summary', ...counts };
};

const getTestResults = async (fileNames) => {
  const testResults = {
    passed: [],
    failed: [],
    summary: null,
  };

  const stream = run({ files: fileNames, concurrency: 4 });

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
  const testFileNames = args.map((fileName) => path.resolve(fileName));
  const testResults = await getTestResults(testFileNames);

  dispTestResults(testResults);
};

main(process.argv.slice(2));

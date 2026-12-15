const filterTestData = (event) => {
  const { type, data } = event;

  const testName = data.name;
  const suiteName = data.classname || '';

  const line = data.line;
  const column = data.column;
  const file = data.file;
  const fileInfo = { line, column, file };

  return { type, testName, suiteName, fileInfo };
};

const filterTestSummary = (event) => {
  const { data: { counts } } = event;
  return { type: 'test:summary', ...counts };
};

module.exports = { filterTestData, filterTestSummary };

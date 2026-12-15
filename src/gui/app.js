const r = require("raylib");
const { runTests } = require("../testrunner/runner");
const { resolveFilePaths } = require("../files");

const running = () => !r.WindowShouldClose();
const teardown = () => { r.CloseWindow(); };

const createWorld = (filePaths) => {
  const screen = {
    width: 800,
    height: 1000,
    title: "Test Runner",
    fps: 60,
    isFocused: true,
    wasFocused: false,
  };

  const tests = {
    isUpdating: false,
    rerunRequested: false,
    filePaths,
    results: null,
  };

  return { screen, tests };
};

const setupWindow = (screen) => {
  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(screen.width, screen.height, screen.title);
  r.SetTargetFPS(screen.fps);
};

const setup = (fileNames) => {
  const filePaths = resolveFilePaths(fileNames);
  const world = createWorld(filePaths);

  setupWindow(world.screen);

  return world;
};

const hasGainedFocus = (screen) => screen.isFocused !== screen.wasFocused;

const updateTestResults = async (tests) => {
  tests.rerunRequested = true;

  if (tests.isUpdating) return;

  tests.isUpdating = true;

  try {
    while (tests.rerunRequested) {
      tests.rerunRequested = false;

      const nextTestResults = await runTests(tests.filePaths);
      tests.results = nextTestResults;
    }
  } catch (error) {
    console.error("Failed to run tests:", error);
  } finally {
    tests.isUpdating = false;
  }
};

const update = (world) => {
  const { screen } = world;
  screen.isFocused = r.IsWindowFocused();

  if (hasGainedFocus(screen)) {
    if (screen.isFocused) {
      updateTestResults(world.tests);
    }

    screen.wasFocused = screen.isFocused;
  }
};

const drawTestSummary = (testResults, text) => {
  const totalTestsCount = testResults.summary.tests;
  const totalTestsPassed = testResults.summary.passed;
  const totalTestsFailed = testResults.summary.failed;

  const passedStatus = `Tests passed: ${totalTestsPassed} out of ${totalTestsCount}`;
  const failedStatus = `Tests failed: ${totalTestsFailed} out of ${totalTestsCount}`;

  r.DrawText(passedStatus, text.passed.x, text.passed.y, text.passed.size, r.WHITE);
  r.DrawText(failedStatus, text.failed.x, text.failed.y, text.failed.size, r.WHITE);
};

const drawFailingTestResults = (failedTests, text) => {
  for (let i = 0; i < failedTests.length; i++) {
    const x = text.startX;
    const y = text.startY + (i * 100) + text.size;

    const failedTest = failedTests[i];
    const testName = `Test: ${failedTest.suiteName}/${failedTest.testName}`;
    const fileName = failedTest.fileInfo.file;
    const location =
      `Location: ${fileName.slice(fileName.lastIndexOf('/'))}-${failedTest.fileInfo.line}:${failedTest.fileInfo.column}`;

    r.DrawText(testName, x, y, text.size, r.WHITE);
    r.DrawText(location, x, y + 50, text.size, r.WHITE);
  }
};

const drawTestResults = (testResults, screen) => {
  if (!testResults) return;

  drawTestSummary(
    testResults,
    {
      passed: { x: 100, y: 100, size: 30 },
      failed: { x: 100, y: 150, size: 30 }
    });
  drawFailingTestResults(testResults.failed,
    { startX: screen.width * 0.1, startY: screen.height * 0.2 + 20, size: 20 });
};

const draw = (world) => {
  const { tests: { results: testResults }, screen } = world;

  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  drawTestResults(testResults, screen);

  r.EndDrawing();
};

module.exports = { running, teardown, setup, update, draw };

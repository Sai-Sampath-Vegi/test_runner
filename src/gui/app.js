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
  r.SetConfigFlags(r.FLAG_WINDOW_RESIZABLE);
  r.InitWindow(screen.width, screen.height, screen.title);
};

const setup = (fileNames) => {
  const filePaths = resolveFilePaths(fileNames);
  const world = createWorld(filePaths);

  setupWindow(world.screen);

  return world;
};

const hasGainedFocus = (screen) => screen.isFocused !== screen.wasFocused;

const updateWindowSize = (screen) => {
  screen.width = r.GetScreenWidth();
  screen.height = r.GetScreenHeight();
};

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

  if (r.IsWindowResized()) {
    updateWindowSize(world.screen);
  }

  if (hasGainedFocus(screen)) {
    if (screen.isFocused) {
      updateTestResults(world.tests);
    }

    screen.wasFocused = screen.isFocused;
  }
};

const drawTestResults = (testResults) => {
  // yet to finish
};

const draw = (world) => {
  const { tests: { results: testResults } } = world;

  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  drawTestResults(testResults);

  r.EndDrawing();
};

module.exports = { running, teardown, setup, update, draw };

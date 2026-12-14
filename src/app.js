const r = require("raylib");

const running = () => !r.WindowShouldClose();
const teardown = () => { r.CloseWindow(); };

const createWorld = () => {
  const screen = {
    width: 800,
    height: 1000,
    title: "Test Runner",
    isFocused: true,
    wasFocused: true,
  };

  return { screen };
};

const setupWindow = (screen) => {
  r.SetTraceLogLevel(r.LOG_NONE);
  r.SetConfigFlags(r.FLAG_WINDOW_RESIZABLE);
  r.InitWindow(screen.width, screen.height, screen.title);
};

const setup = () => {
  const world = createWorld();
  setupWindow(world.screen);
  return world;
};

const updateWindowSize = (screen) => {
  screen.width = r.GetScreenWidth();
  screen.height = r.GetScreenHeight();
};

const update = (world) => {
  const { screen } = world;
  screen.isFocused = r.IsWindowFocused();

  if (r.IsWindowResized()) {
    updateWindowSize(world.screen);
  }

  if (screen.isFocused !== screen.wasFocused) {
    if (screen.isFocused) {
      console.log("focused");
    } else {
      console.log("not focused");
    }
    screen.wasFocused = screen.isFocused;
  }
};

const draw = (world) => {
  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  r.EndDrawing();
};

module.exports = { running, teardown, setup, update, draw };

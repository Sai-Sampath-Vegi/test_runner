const app = require("./src/app");

const loop = (world) => {
  while (app.running()) {
    app.update(world);
    app.draw(world);
  }
};

const main = () => {
  const world = app.setup();
  loop(world);
  app.teardown(world);
};

main();

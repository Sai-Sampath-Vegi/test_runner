const app = require("./src/gui/app");

const nextFrame = () =>
  new Promise(resolve => setImmediate(resolve));

const loop = async (world) => {
  while (app.running()) {
    app.update(world);
    app.draw(world);
    await nextFrame();
  }
};

const main = async (args) => {
  const world = app.setup(args);

  try {
    await loop(world);
  } finally {
    app.teardown(world);
  }
};

main(process.argv.slice(2));

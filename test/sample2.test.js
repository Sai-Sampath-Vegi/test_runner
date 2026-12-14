const assert = require("node:assert");
const { describe, it } = require("node:test");

describe("sample tests 3", () => {
  it("test 1", () => {
    assert.ok(true);
  });

  it("test 2", () => {
    assert.strictEqual(4 - 5, -1);
  });

  it("test 3", () => {
    assert.ok(false);
  });
});

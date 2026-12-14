const assert = require("node:assert");
const { describe, it } = require("node:test");

describe("sample tests 1", () => {
  it("test 1", () => {
    assert.ok(true);
  });

  it("test 2", () => {
    assert.strictEqual(4 - 5, -1);
  });

  it("test 3", () => {
    assert.ok(true);
  });
});

describe("sample tests 2", () => {
  it("test 1", () => {
    assert.ok(true);
  });

  it("test 2", () => {
    assert.strictEqual(4 - 5, -2);
  });

  it("test 3", () => {
    assert.ok(true);
  });
});

it("test 9", () => {
  assert.ok(true);
});

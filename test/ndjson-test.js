import assert from "node:assert";
import {it} from "vitest";
import {csvParse} from "d3-dsv";
import {formatLines, parseLines} from "../bin/ndjson.js";

it("a header without records produces an empty JSON Lines stream", () => {
  assert.strictEqual(formatLines(csvParse("time,value\n")), "");
  assert.deepStrictEqual(parseLines(""), []);
  assert.deepStrictEqual(parseLines("\r\n"), []);
});

it("nonempty streams retain one newline per record", () => {
  const rows = [{x: "a"}, {x: "b"}];
  assert.strictEqual(formatLines(rows), '{"x":"a"}\n{"x":"b"}\n');
  assert.deepStrictEqual(parseLines('{"x":"a"}\r\n{"x":"b"}\r\n'), rows);
  assert.throws(() => parseLines('{}\n\n{}'), SyntaxError);
});

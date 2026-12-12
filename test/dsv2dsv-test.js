import assert from "node:assert";
import {Buffer} from "node:buffer";
import {EOL} from "node:os";
import process from "node:process";
import rw from "rw";
import {it, vi} from "vitest";

it("csv2tsv preserves column order, repeated headers and row lengths", async () => {
  const argv = process.argv;
  const input = Buffer.from("id,score,score,1\na,2,3,4\nb,5\nc,6,7,8,9\n");
  let output;
  try {
    process.argv = [process.execPath, "csv2tsv"];
    vi.spyOn(rw.dash, "readFile").mockImplementation((file, done) => done(null, input));
    vi.spyOn(rw.dash, "writeFile").mockImplementation((file, data, done) => {
      output = data.toString();
      done(null);
    });
    await vi.importActual("../bin/dsv2dsv.js");
    assert.strictEqual(output, "id\tscore\tscore\t1\na\t2\t3\t4\nb\t5\nc\t6\t7\t8\t9" + EOL);
  } finally {
    process.argv = argv;
    vi.restoreAllMocks();
  }
});

import assert from "node:assert";
import {Buffer} from "node:buffer";
import {readFileSync} from "node:fs";
import {EOL} from "node:os";
import process from "node:process";
import {Command} from "commander";
import rw from "rw";
import {it, vi} from "vitest";

const {bin} = JSON.parse(readFileSync("package.json", "utf8"));
const csv = "x,y\n1,2";
const tsv = "x\ty\n1\t2";
const json = '[{"x":"1","y":"2"}]';

// npm's Windows shims pass the script path, not the alias, as argv[1].
for (const [name, input, expected] of [
  ["csv2tsv", csv, tsv],
  ["tsv2csv", tsv, csv],
  ["tsv2json", tsv, json],
  ["json2tsv", json, tsv]
]) {
  it(`${name} uses the right delimiter when invoked by script path`, async () => {
    const argv = process.argv;
    vi.resetModules();
    vi.doMock("commander", () => ({program: new Command()}));
    vi.spyOn(rw.dash, "readFile").mockImplementation((path, done) => done(null, Buffer.from(input)));
    const write = vi.spyOn(rw.dash, "writeFile").mockImplementation((path, data, done) => done(null));
    try {
      process.argv = [process.execPath, bin[name]];
      await vi.importActual(`../${bin[name]}`);
      assert.strictEqual(write.mock.calls[0][1].toString(), expected + EOL);
    } finally {
      process.argv = argv;
      vi.restoreAllMocks();
      vi.doUnmock("commander");
    }
  });
}

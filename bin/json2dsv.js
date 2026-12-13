#!/usr/bin/env node

import {EOL} from "node:os";
import {basename, dirname, resolve} from "node:path";
import {readFileSync} from "node:fs";
import {fileURLToPath} from "node:url";
import rw from "rw";
import {program} from "commander";
import iconv from "iconv-lite";
import {dsvFormat} from "d3-dsv";
import {parseLines} from "./ndjson.js";

const progname = basename(process.argv[1]);
const defaultOutDelimiter = progname.slice(-3) === "tsv" ? "\t" : ",";

const options = program
    .version(JSON.parse(readFileSync(resolve(dirname(fileURLToPath(import.meta.url)), "../package.json"))).version)
    .usage("[options] [file]")
    .option("-o, --out <file>", "output file name; defaults to “-” for stdout", "-")
    .option("-w, --output-delimiter <character>", "output delimiter character", defaultOutDelimiter)
    .option("-n, --newline-delimited", "accept newline-delimited JSON")
    .option("--input-encoding <encoding>", "input character encoding; defaults to “utf8”", "utf8")
    .option("--output-encoding <encoding>", "output character encoding; defaults to “utf8”", "utf8")
    .parse(process.argv)
    .opts();

const outFormat = dsvFormat(options.outputDelimiter);

rw.dash.readFile(program.args[0] || "-", (error, text) => {
  if (error) throw error;
  text = iconv.decode(text, options.inputEncoding);
  const rows = options.newlineDelimited ? parseLines(text) : JSON.parse(text);
  const output = options.newlineDelimited && !rows.length ? "" : outFormat.format(rows) + EOL;
  rw.dash.writeFile(options.out, iconv.encode(output, options.outputEncoding), (error) => {
    if (error) throw error;
  });
});

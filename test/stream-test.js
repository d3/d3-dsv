import assert from "node:assert/strict";
import {it} from "vitest";
import {dsvFormat} from "d3-dsv";

it("streams quoted rows across every split, including CRLF and escaped quotes", async () => {
  for (const delimiter of [",", "\t", ";"]) {
    const dsv = dsvFormat(delimiter);
    for (const text of ["", "\n", "\r\n\r\n", "a\rb\n", 'a,"b\r\nc","d""e"\r\n,🙂,\nlast,', '""']) {
      const input = text.replaceAll(",", delimiter);
      const expected = dsv.parseRows(input);
      for (let i = 0; i <= input.length; ++i) {
        const chunks = [input.slice(0, i), "", input.slice(i)];
        assert.deepEqual(await Array.fromAsync(dsv.parseRowsStream(chunks)), expected);
      }
    }
  }
});

it("filters by original index and closes the source on early exit", async () => {
  let closed = false;
  async function* chunks() {
    try {
      yield "skip\nkeep\n";
      assert.fail("unexpected read");
    } finally {
      closed = true;
    }
  }
  for await (const row of dsvFormat(",").parseRowsStream(chunks(), (r, i) => i ? r : null)) {
    assert.deepEqual(row, ["keep"]);
    break;
  }
  assert.ok(closed);
});

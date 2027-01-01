# d3-dsv

<a href="https://d3js.org"><img src="https://github.com/d3/d3/raw/main/docs/public/logo.svg" width="256" height="256"></a>

This module provides a parser and formatter for delimiter-separated values, most commonly [comma-](https://en.wikipedia.org/wiki/Comma-separated_values) (CSV) or tab-separated values (TSV). These tabular formats are popular with spreadsheet programs such as Microsoft Excel, and are often more space-efficient than JSON. This implementation is based on [RFC 4180](http://tools.ietf.org/html/rfc4180).

## Streaming rows

```js
const response = await fetch("data.csv");
const text = response.body.pipeThrough(new TextDecoderStream());
for await (const row of d3.dsvFormat(",").parseRowsStream(text)) {
  console.log(row);
}
```

Pass a synchronous or asynchronous iterable of decoded strings. Records can span
chunks. The optional row function receives the row and zero-based index, as in
`parseRows`. Returning null or undefined skips a row. Iteration retains the
current chunk and unfinished record, and stops reading when the consumer exits.

## Resources

- [Documentation](https://d3js.org/d3-dsv)
- [Examples](https://observablehq.com/@d3/-/collection/d3-dsv)
- [Releases](https://github.com/d3/d3-dsv/releases)
- [Getting help](https://d3js.org/community)

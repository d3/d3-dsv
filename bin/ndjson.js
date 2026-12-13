export function formatLines(rows) {
  return rows.map(row => JSON.stringify(row) + "\n").join("");
}

export function parseLines(text) {
  text = text.trim();
  return text ? text.split(/\r?\n/g).map(line => JSON.parse(line)) : [];
}

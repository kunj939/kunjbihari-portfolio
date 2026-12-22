import { writeFileSync } from "node:fs";
const blue = "#164aff";
function svg(name, box, body) {
  writeFileSync(
    "assets/" + name + ".svg",
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' +
      box +
      '">' +
      body +
      "</svg>",
  );
}
const seq = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
// Orthographic projection. Paint from back to front to hide occluded grid lines.
function point(i, j) {
  let u = i / 68,
    v = j / 68;
  let hill = (x, y, r) => Math.exp(-((u - x) ** 2 + (v - y) ** 2) / r);
  let z =
    231 * hill(0.59, 0.32, 0.042) +
    126 * hill(0.23, 0.63, 0.034) +
    93 * hill(0.88, 0.75, 0.028) -
    42 * hill(0.52, 0.72, 0.03) +
    9 * Math.sin(9 * u + 5 * v);
  return [300 + 272 * (u - v), 181 + 132 * (u + v) - z]
    .map(Math.round)
    .join(",");
}
let mesh = seq(
  68,
  (j) =>
    '<polygon points="' +
    seq(69, (i) => point(i, j) + " ") +
    seq(69, (i) => point(68 - i, j + 1) + " ") +
    '"/><path fill="none" d="' +
    seq(69, (i) => "M" + point(i, j) + "L" + point(i, j + 1)) +
    '"/>',
);
let marks =
  '<path stroke="#858c9b" d="M22 24h12m-6-6v12M566 24h12m-6-6v12M22 456h12m-6-6v12M566 456h12m-6-6v12"/>';
svg(
  "landscape",
  "0 0 600 480",
  marks +
    '<path stroke="#7791dc" stroke-dasharray="4 5" fill="none" d="M28 313V190M572 313V180M300 447V30M28 313L572 313M28 344L300 476L572 344"/><g fill="#faf9f5" stroke="' +
    blue +
    '" stroke-width=".86" stroke-linejoin="round">' +
    mesh +
    "</g>" +
    [
      [40, 22, 33],
      [16, 43, 108],
      [60, 51, 155],
    ]
      .map(([i, j, y]) => {
        let [x, h] = point(i, j).split(",");
        return (
          '<path stroke="' +
          blue +
          '" stroke-dasharray="4 4" d="M' +
          x +
          " " +
          h +
          "V" +
          y +
          '"/><circle cx="' +
          x +
          '" cy="' +
          h +
          '" r="5" fill="' +
          blue +
          '" stroke="white"/><circle cx="' +
          x +
          '" cy="' +
          y +
          '" r="3" fill="' +
          blue +
          '"/>'
        );
      })
      .join(""),
);
svg(
  "fusion",
  "0 0 500 310",
  [
    [140, 119],
    [315, 100],
    [247, 216],
  ]
    .map(
      ([x, y], k) =>
        '<g transform="translate(' +
        x +
        " " +
        y +
        ") rotate(" +
        (k * 45 - 30) +
        ')" fill="' +
        [blue, "#141414", "#819bf7"][k] +
        '">' +
        seq(
          115,
          (i) =>
            '<circle cx="' +
            Math.round(10 * Math.sqrt(i) * Math.cos(i * 2.4)) +
            '" cy="' +
            Math.round(5 * Math.sqrt(i) * Math.sin(i * 2.4)) +
            '" r="' +
            ((i % 4) + 1) +
            '"/>',
        ) +
        "</g>",
    )
    .join(""),
);

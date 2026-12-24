// Writes the length of the longest palindromic substring for each input line.
import fs from "fs";

function padWord(word: string): string {
  const pieces: string[] = ["^"];
  for (const ch of word) {
    pieces.push("#");
    pieces.push(ch);
  }
  pieces.push("#");
  pieces.push("$");
  return pieces.join("");
}

function mirrorIndex(centre: number, index: number): number {
  const offset = index - centre;
  return centre - offset;
}

function longestPalindrome(word: string): number {
  if (word.length === 0) {
    return 0;
  }
  const padded = padWord(word);
  const radii: number[] = new Array(padded.length).fill(0);
  let centre = 0;
  let reach = 0;
  let best = 0;
  for (let index = 1; index < padded.length - 1; index += 1) {
    let span = 0;
    if (index < reach) {
      const mirrored = radii[mirrorIndex(centre, index)];
      span = Math.min(reach - index, mirrored);
    }
    while (padded[index - span - 1] === padded[index + span + 1]) {
      span += 1;
    }
    radii[index] = span;
    if (index + span > reach) {
      centre = index;
      reach = index + span;
    }
    if (span > best) {
      best = span;
    }
  }
  return best;
}

function splitRows(contents: string): string[] {
  if (contents === "") {
    return [];
  }
  const parts = contents.split("\n");
  parts.pop();
  return parts;
}

const names = fs.readdirSync("/input");
const fileName = names[0];
const contents = fs.readFileSync("/input/" + fileName, "utf8");
const rows = splitRows(contents);
const answers: string[] = [];
for (const row of rows) {
  answers.push(String(longestPalindrome(row)));
}
fs.mkdirSync("/output", { recursive: true });
const outName = fileName.replace(/\.in$/, ".out");
const body = answers.length > 0 ? answers.join("\n") + "\n" : "";
fs.writeFileSync("/output/" + outName, body);

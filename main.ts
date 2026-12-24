// Writes the length of the longest palindromic substring for each input line.
import fs from "fs";

// Manacher's algorithm: linear scan over a separator-padded copy.
const longestPalindrome = (word: string): number => {
  if (word === "") return 0;
  const padded = ["^", ...[...word].flatMap((ch) => ["#", ch]), "#", "$"].join("");
  const radii = new Array<number>(padded.length).fill(0);
  let centre = 0;
  let reach = 0;
  let answer = 0;
  let index = 1;
  while (index < padded.length - 1) {
    let span = index < reach ? Math.min(reach - index, radii[2 * centre - index]) : 0;
    while (padded[index - span - 1] === padded[index + span + 1]) span += 1;
    radii[index] = span;
    if (index + span > reach) {
      centre = index;
      reach = index + span;
    }
    answer = Math.max(answer, span);
    index += 1;
  }
  return answer;
};

const [fileName] = fs.readdirSync("/input");
const contents = fs.readFileSync(`/input/${fileName}`, "utf8");
const rows = contents === "" ? [] : contents.split("\n").slice(0, -1);
fs.mkdirSync("/output", { recursive: true });
const rendered = rows.map((row) => String(longestPalindrome(row)));
fs.writeFileSync(`/output/${fileName.replace(/\.in$/, ".out")}`, rendered.length ? rendered.join("\n") + "\n" : "");

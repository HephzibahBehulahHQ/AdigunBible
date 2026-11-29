// Draft only the assigned Psalm range from local source-ordered verse data.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { writePsalmsDraft } from '../scripts/draft-local-psalms-common.mjs';

const chapter = Number(process.argv[2]);
if (!Number.isInteger(chapter) || chapter < 61 || chapter > 80) {
  throw new Error('Usage: node Psalms/draft-assigned-psalm.mjs <chapter 61..80>');
}
const source = readFileSync(`Psalms/Chapter ${chapter}.txt`, 'utf8');
const sourceCount = source.split(/\r?\n/u)
  .filter((line) => line.startsWith(`Psalms ${chapter}:`)).length;
const { default: rows } = await import(pathToFileURL(resolve(`Psalms/Chapter ${chapter} - Verse Data.mjs`)));
if (rows.length !== sourceCount) throw new Error(`Psalm ${chapter}: ${rows.length} draft rows; ${sourceCount} source verses`);
writePsalmsDraft(chapter, rows.map(([text, ...sw]) => ({ text, sw })),
  `saved local Psalm ${chapter} (${sourceCount} source verses)`);

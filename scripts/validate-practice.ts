import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import { DOCUMENT_URL, lessons, practiceItems, topics } from '../src/practice/library';
import { verbItems } from '../src/verbs/library';
import { parseSource, sourceTexts } from './lesson-source';

const lessonIds = new Set(lessons.map((lesson) => lesson.id));
const itemIds = new Set<string>();
const topicIds = new Set(topics.map((topic) => topic.id));
const kinds = new Map<string, number>();
const normalize = (text: string) =>
  text
    .toLocaleLowerCase('nl')
    .replace(/[‘’]/g, "'")
    .replace(/[.,!?;:]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

// Each chip must be usable as a whole, including chips with multiple words.
function canBuild(answer: string, chips: string[]): boolean {
  if (!chips.length) return answer === '';
  return chips.some((chip, index) => {
    if (answer !== chip && !answer.startsWith(`${chip} `)) return false;
    return canBuild(answer.slice(chip.length).trimStart(), chips.filter((_, i) => i !== index));
  });
}

assert.equal(lessonIds.size, lessons.length, 'Duplicate lesson ID');
assert.equal(topicIds.size, topics.length, 'Duplicate topic ID');
assert.match(DOCUMENT_URL, /^https:\/\/docs\.google\.com\/document\/d\//);

for (const entry of practiceItems) {
  assert(!itemIds.has(entry.id), `Duplicate item ID: ${entry.id}`);
  itemIds.add(entry.id);
  assert(lessonIds.has(entry.lessonId), `Unknown lesson: ${entry.id}`);
  assert(entry.topicIds.length > 0, `Missing topic: ${entry.id}`);
  assert.equal(new Set(entry.topicIds).size, entry.topicIds.length, `Duplicate topic tag: ${entry.id}`);
  for (const topicId of entry.topicIds) assert(topicIds.has(topicId), `Unknown topic ${topicId}: ${entry.id}`);
  assert(Number.isSafeInteger(entry.revision) && entry.revision >= 1, `Invalid revision: ${entry.id}`);
  for (const field of ['title', 'cue', 'prompt', 'answer', 'explanation', 'dutch', 'english'] as const) {
    assert(entry[field].trim(), `Missing ${field}: ${entry.id}`);
  }
  assert(entry.source.label && entry.source.quote, `Missing source: ${entry.id}`);
  kinds.set(entry.kind, (kinds.get(entry.kind) ?? 0) + 1);

  if (entry.kind === 'verb') {
    assert.equal(entry.reference?.length, 3, `Missing verb reference: ${entry.id}`);
    assert(entry.source.adapted, `Transformation must be labelled as adapted: ${entry.id}`);
  }
}

for (const entry of [...practiceItems, ...verbItems]) {
  if (/(?:^|[.!?]\s+)(?:choose|pick|select)\b/i.test(entry.prompt)) {
    assert(entry.choice, `Prompt asks to choose without visible options: ${entry.id}`);
  }
  if (entry.choice) {
    assert(entry.kind === 'contrast', `Choice is only supported for contrasts: ${entry.id}`);
    const options = entry.choice.options.map(normalize);
    assert(options.length >= 2 && options.every(Boolean) && new Set(options).size === options.length, `Invalid options: ${entry.id}`);
    assert(entry.choice.options.includes(entry.choice.correct), `Correct choice is unavailable: ${entry.id}`);
  }
  if (entry.kind !== 'build') continue;
  assert(entry.tokens && entry.tokens.length > 1, `Missing tokens: ${entry.id}`);
  assert(entry.acceptedAnswers && entry.acceptedAnswers.includes(entry.answer), `Model answer is not accepted: ${entry.id}`);
  const chips = entry.tokens.map(normalize);
  assert(chips.every(Boolean), `Blank chip: ${entry.id}`);
  for (const accepted of entry.acceptedAnswers) {
    assert(canBuild(normalize(accepted), chips), `Unbuildable answer: ${entry.id}: ${accepted}`);
  }
}

assert.deepEqual([...kinds.keys()].sort(), ['build', 'contrast', 'recall', 'verb']);
for (const lesson of lessons) assert(practiceItems.some((item) => item.lessonId === lesson.id), `Lesson has no exercises: ${lesson.id}`);
for (const topic of topics) assert(practiceItems.some((item) => item.topicIds.includes(topic.id)), `Topic has no exercises: ${topic.id}`);

// Pass the private source extract to verify quotes without adding lesson notes to the repository.
if (process.argv[2]) {
  const source = parseSource(JSON.parse(readFileSync(process.argv[2], 'utf8')));
  const passages = sourceTexts(source);
  for (const entry of practiceItems) {
    assert(
      passages.some((passage) => passage.includes(entry.source.quote)),
      `Source quotation is not exact: ${entry.id}: ${entry.source.quote}`,
    );
  }
}

console.log(`${practiceItems.length} practice items in ${lessons.length} lesson groups and ${topics.length} topics: ${[...kinds].map(([kind, count]) => `${count} ${kind}`).join(', ')}.`);
console.log(process.argv[2] ? 'All source quotations match the teacher document.' : 'Source quotations were not checked; pass the source JSON path to verify them.');

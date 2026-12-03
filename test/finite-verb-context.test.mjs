import assert from 'node:assert/strict';
import test from 'node:test';
import { tagText, tagWordPos } from '@lenticule-science/english-language-algebra/tag';
import { realizeClause } from '@lenticule-science/english-language-algebra/realizing';

test('grade is a base verb in native do-support and a noun in the grade', () => {
  for (const auxiliary of ['does', 'did']) {
    const { sentences: [sentence] } = tagText(`Mary ${auxiliary} not grade the exam.`, { sourceOccurrences: true });
    assert.deepEqual(sentence.words[3].tags, ['verb']);
    assert.ok(sentence.words[3].feats.includes('base'));
    assert.equal(sentence.occurrences.roles[0].verb, 3);
    assert.equal(sentence.occurrences.roles[0].patient, 5);
  }
  assert.deepEqual(tagWordPos('grade'), ['noun']);
  const { sentences: [sentence] } = tagText('Mary read the grade.');
  assert.deepEqual(sentence.words[3].tags, ['noun']);
  assert.equal(sentence.roles[0].patient, 'grade');
});

test('grade does not acquire a contextual verb feature across punctuation', () => {
  const { sentences } = tagText('Mary did not, grade the exam. Mary did not. Grade the exam.');
  assert.deepEqual(sentences[0].words[3].tags, ['noun']);
  assert.deepEqual(sentences[2].words[0].tags, ['noun']);
});

test('native grade realization distinguishes tense and keeps do-support negation', () => {
  const input = { subject: 'Mary', verb: 'grade', object: 'the exam', negated: true };
  assert.equal(realizeClause({ ...input, tense: 'past' }).text, 'Mary did not grade the exam');
  assert.equal(realizeClause({ ...input, tense: 'present' }).text, 'Mary does not grade the exam');
});

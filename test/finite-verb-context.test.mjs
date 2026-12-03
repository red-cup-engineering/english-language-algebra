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

test('will licenses grade as a base verb in affirmative and negative clauses', () => {
  for (const negated of [false, true]) {
    const source = realizeClause({ subject: 'Mary', verb: 'grade', object: 'the exam', tense: 'future', negated }).text;
    assert.equal(source, negated ? 'Mary will not grade the exam' : 'Mary will grade the exam');
    const { sentences: [sentence] } = tagText(source + '.', { sourceOccurrences: true });
    const verb = negated ? 3 : 2;
    assert.deepEqual(sentence.words[verb].tags, ['verb']);
    assert.ok(sentence.words[verb].feats.includes('base'));
    assert.deepEqual(sentence.occurrences.roles.map(({ agent, verb, patient }) => [agent, verb, patient]), [[0, verb, verb + 2]]);
  }
});

test('will licenses neither an intervening determiner nor a cross-punctuation grade', () => {
  for (const source of ['Mary will, grade the exam.', 'Mary will not, grade the exam.', 'Mary read the grade.', 'Mary can grade the exam.']) {
    const { sentences } = tagText(source);
    assert.deepEqual(sentences.flatMap(sentence => sentence.words).find(word => word.text === 'grade').tags, ['noun']);
  }
});

test('English realizes present perfect and tags the lexical predicate separately from has', () => {
  for (const [verb, form] of [['build', 'built'], ['grade', 'graded'], ['read', 'read'], ['see', 'seen'], ['write', 'written']]) {
    for (const negated of [false, true]) {
      const input = { subject: 'Mary', verb, object: 'the record', aspect: 'perfect', negated };
      const { text } = realizeClause(input);
      assert.equal(text, 'Mary has ' + (negated ? 'not ' : '') + form + ' the record');
      const { sentences: [sentence] } = tagText(text + '.', { sourceOccurrences: true });
      const index = negated ? 3 : 2;
      assert.deepEqual(sentence.words[index].tags, ['verb']);
      assert.equal(sentence.occurrences.roles[0].verb, index);
      assert.equal(sentence.occurrences.roles[0].patient, index + 2);
    }
  }
  assert.equal(realizeClause({ subject: 'They', verb: 'write', aspect: 'perfect' }).text, 'They have written');
  assert.deepEqual(tagWordPos('grade'), ['noun']);
  assert.deepEqual(tagWordPos('garden'), ['verb', 'noun']);
  assert.throws(() => realizeClause({ subject: 'Mary', verb: 'nonesuch', aspect: 'perfect' }), /No attested English perfect participle/);
});

test('past perfect agrees independently of subject number and binds its lexical verb', () => {
  const spec = { verb: 'write', tense: 'past', aspect: 'perfect', object: 'the record' };
  assert.equal(realizeClause({ ...spec, subject: 'They' }).text, 'They had written the record');
  const { text } = realizeClause({ ...spec, subject: 'Mary', negated: true });
  assert.equal(text, 'Mary had not written the record');
  const { sentences: [sentence] } = tagText(text + '.', { sourceOccurrences: true });
  assert.ok(sentence.words[1].tags.includes('aux'));
  assert.ok(sentence.words[3].feats.includes('perfect'));
  assert.equal(sentence.occurrences.roles[0].verb, 3);
});

test('progressive realization agrees with the subject and preserves native lexical roles', () => {
  const spec = { verb: 'write', aspect: 'progressive', object: 'the record' };
  for (const [subject, finite] of [['I', 'am'], ['They', 'are'], ['James', 'is']]) {
    assert.equal(realizeClause({ ...spec, subject }).text, subject + ' ' + finite + ' writing the record');
  }
  assert.equal(realizeClause({ ...spec, subject: 'They', tense: 'past', negated: true }).text,
    'They were not writing the record');
  const { text } = realizeClause({ ...spec, subject: 'Mary', tense: 'past', verb: 'grade', negated: true });
  assert.equal(text, 'Mary was not grading the record');
  const { sentences: [sentence] } = tagText(text + '.', { sourceOccurrences: true });
  assert.deepEqual(sentence.words[1].tags, ['cop']);
  assert.deepEqual(sentence.words[3].feats, ['nonfin']);
  assert.equal(sentence.occurrences.roles[0].verb, 3);
  assert.throws(() => realizeClause({ ...spec, subject: 'Mary', verb: 'nonesuch' }), /No attested English progressive participle/);
});

test('future aspect keeps both auxiliary tokens and binds the native lexical role frame', () => {
  for (const [aspect, auxiliary, verb, form, feature] of [
    ['perfect', 'have', 'write', 'written', 'perfect'],
    ['perfect', 'have', 'grade', 'graded', 'past'],
    ['progressive', 'be', 'write', 'writing', 'nonfin'],
    ['progressive', 'be', 'grade', 'grading', 'nonfin'],
  ]) {
    for (const subject of ['Mary', 'They']) {
      for (const negated of [false, true]) {
        const spec = { subject, tense: 'future', aspect, verb, negated, object: 'the record' };
        const { text, tokens } = realizeClause(spec);
        const prefix = negated ? ['will', 'not', auxiliary] : ['will', auxiliary];
        assert.deepEqual(tokens, [subject, ...prefix, form, 'the record']);
        assert.equal(text, [subject, ...prefix, form, 'the record'].join(' '));
        const { sentences: [sentence] } = tagText(text + '.', { sourceOccurrences: true });
        const lexicalIndex = prefix.length + 1;
        assert.equal(sentence.words[1].text, 'will');
        assert.ok(sentence.words[1].tags.includes('aux'));
        assert.equal(sentence.words[lexicalIndex - 1].text, auxiliary);
        assert.ok(sentence.words[lexicalIndex].feats.includes(feature));
        assert.deepEqual(sentence.occurrences.roles.map(({ agent, verb, patient }) => [agent, verb, patient]),
          [[0, lexicalIndex, lexicalIndex + 2]]);
        for (const index of [1, lexicalIndex - 1, lexicalIndex]) {
          assert.equal(text.slice(...sentence.wordSourceSpans[index]), sentence.words[index].text);
        }
      }
    }
  }
  assert.throws(() => realizeClause({ subject: 'Mary', tense: 'future', aspect: 'perfect', verb: 'unknown' }), RangeError);
  assert.throws(() => realizeClause({ subject: 'Mary', tense: 'future', aspect: 'progressive', verb: 'unknown' }), RangeError);
  assert.throws(() => realizeClause({ subject: 'Mary', tense: 'future', aspect: 'perfect-progressive', verb: 'write' }), TypeError);
});

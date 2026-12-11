import test from 'node:test';
import assert from 'node:assert/strict';
import {
  MAX_AMOUNT, parseAmount, calculateExcess, checkBhmThreshold, calculateDebt,
} from '../src/lib/calculations.ts';
import {
  MODULE_IDS, shuffle, selectExam, createExam, gradeExam, freshProgress,
} from '../src/lib/learning.ts';
import { questions } from '../src/data/questions.ts';
import { cases } from '../src/data/cases.ts';
import { lessons } from '../src/data/lessons.ts';
import { sources, glossary, LEGAL_CHECKED } from '../src/data/sources.ts';

// These are deterministic unit/content-integrity checks, not browser tests.
function seeded(seed) {
  let value = seed >>> 0;
  return () => {
    value = (1664525 * value + 1013904223) >>> 0;
    return value / 2 ** 32;
  };
}

function examFixture() {
  const selected = selectExam(questions, seeded(49));
  return {
    id: 'deterministic-test-attempt',
    questionIds: selected.map(question => question.id),
    orders: Object.fromEntries(selected.map(question => [question.id, question.choices.map(choice => choice.id)])),
    answers: {},
    startedAt: '2026-12-07T05:00:00.000Z',
    step: 0,
  };
}

test('Amount parsing accepts zero, two decimal places, comma and grouped spaces', () => {
  assert.equal(parseAmount('0'), 0);
  assert.equal(parseAmount(' 1 500 000,25 '), 1_500_000.25);
  assert.equal(parseAmount('1\u00a0500.05'), 1_500.05);
  assert.equal(parseAmount('00012.30'), 12.3);
  assert.equal(parseAmount(String(MAX_AMOUNT)), MAX_AMOUNT);
});

for (const input of ['', '   ', '-1', '+1', 'NaN', 'Infinity', '1e6', '1.234', '12,3,4', '12.', 'abc', '1000000000000.01']) {
  test(`Invalid amount is rejected: ${JSON.stringify(input)}`, () => {
    assert.throws(() => parseAmount(input), Error);
  });
}

test('Excess calculation handles zero, equal payments, underpayment and exact decimal subtraction', () => {
  assert.deepEqual(calculateExcess(0, 0), { paid: 0, owed: 0, excess: 0, shortfall: 0 });
  assert.equal(calculateExcess(150, 150).excess, 0);
  assert.deepEqual(calculateExcess(100, 120), { paid: 100, owed: 120, excess: 0, shortfall: 20 });
  assert.equal(calculateExcess(0.3, 0.2).excess, 0.1);
  assert.equal(calculateExcess(15_000_000, 10_500_000).excess, 4_500_000);
});

test('Public calculation entry points reject invalid numeric amounts', () => {
  for (const value of [-1, NaN, Infinity, 1.234, MAX_AMOUNT + 1]) {
    assert.throws(() => calculateExcess(value, 0));
    assert.throws(() => calculateExcess(0, value));
    assert.throws(() => checkBhmThreshold(value, 400_000));
    assert.throws(() => calculateDebt(1, value, 0, 0, true));
  }
});

test('BHM boundary includes equality and distinguishes amounts immediately below and above', () => {
  assert.deepEqual(checkBhmThreshold(80_000, 400_000), {
    excess: 80_000, bhm: 400_000, threshold: 80_000, withinBoundary: true, equalsBoundary: true,
  });
  assert.equal(checkBhmThreshold(79_999.99, 400_000).withinBoundary, true);
  assert.equal(checkBhmThreshold(79_999.99, 400_000).equalsBoundary, false);
  assert.equal(checkBhmThreshold(80_000.01, 400_000).withinBoundary, false);
  assert.equal(checkBhmThreshold(0, 400_000).withinBoundary, true);
});

test('BHM comparison does not round away sub-tiyin thresholds; zero BHM is rejected', () => {
  assert.equal(checkBhmThreshold(0.2, 1.01).threshold, 0.202);
  assert.equal(checkBhmThreshold(0.2, 1.01).withinBoundary, true);
  assert.equal(checkBhmThreshold(0.21, 1.01).withinBoundary, false);
  assert.throws(() => checkBhmThreshold(10, 0), /BHM/);
});

test('Consent permits the 15m − (4m + 0.5m) example and accounts for interest', () => {
  const result = calculateDebt(15_000_000, 4_000_000, 500_000, 0, true);
  assert.equal(result.totalDebt, 4_500_000);
  assert.equal(result.coveredDebt, 4_500_000);
  assert.equal(result.refundableBalance, 10_500_000);
  assert.equal(result.remainingDebt, 0);
  assert.equal(calculateDebt(15_000_000, 4_000_000, 500_000, 200_000, true).refundableBalance, 10_300_000);
});

test('Without consent no amount is deducted and debt remains outstanding', () => {
  const result = calculateDebt(15_000_000, 4_000_000, 500_000, 200_000, false);
  assert.equal(result.coveredDebt, 0);
  assert.equal(result.refundableBalance, 15_000_000);
  assert.equal(result.remainingDebt, 4_700_000);
  assert.equal(result.consent, false);
});

test('Debt greater than the excess shows zero balance and the unpaid debt', () => {
  const result = calculateDebt(100, 150, 10, 5, true);
  assert.equal(result.coveredDebt, 100);
  assert.equal(result.refundableBalance, 0);
  assert.equal(result.remainingDebt, 65);
  assert.equal(calculateDebt(100, 150, 10, 5, false).remainingDebt, 165);
});

test('Debt arithmetic covers zeros, exact decimals and maximum permitted values without overflow', () => {
  const zero = calculateDebt(0, 0, 0, 0, true);
  assert.equal(zero.totalDebt, 0);
  assert.equal(zero.refundableBalance, 0);
  const decimals = calculateDebt(0.6, 0.1, 0.2, 0.3, true);
  assert.equal(decimals.totalDebt, 0.6);
  assert.equal(decimals.remainingDebt, 0);
  assert.equal(decimals.refundableBalance, 0);
  const maximum = calculateDebt(MAX_AMOUNT, MAX_AMOUNT, MAX_AMOUNT, MAX_AMOUNT, true);
  assert.equal(maximum.totalDebt, MAX_AMOUNT * 3);
  assert.equal(maximum.remainingDebt, MAX_AMOUNT * 2);
  assert.equal(maximum.refundableBalance, 0);
});

test('The final bank has 30 questions, exactly six per module, and all three assessment types', () => {
  assert.equal(questions.length, 30);
  for (const moduleId of MODULE_IDS) {
    assert.equal(questions.filter(question => question.module === moduleId).length, 6);
  }
  assert.deepEqual(new Set(questions.map(question => question.kind)), new Set(['knowledge', 'calculation', 'scenario']));
});

test('Every bank, lesson and case question has four distinct choices and specific explanations', () => {
  const all = [...questions, ...lessons.map(lesson => lesson.exercise), ...cases.map(item => item.question)];
  for (const question of all) {
    assert.equal(question.choices.length, 4, question.id);
    assert.equal(new Set(question.choices.map(choice => choice.id)).size, 4, question.id);
    assert.equal(new Set(question.choices.map(choice => choice.text)).size, 4, question.id);
    assert.equal(question.choices.filter(choice => choice.id === question.correctId).length, 1, question.id);
    assert.ok(question.prompt.trim().length > 10, question.id);
    assert.ok(question.explanation.trim().length > 20, question.id);
    for (const choice of question.choices) assert.ok(choice.reason.trim().length > 15, `${question.id}/${choice.id}`);
  }
});

test('Question IDs are unique across the bank, lesson exercises and cases', () => {
  const allIds = [...questions.map(question => question.id), ...lessons.map(lesson => lesson.exercise.id), ...cases.map(item => item.question.id)];
  assert.equal(new Set(allIds).size, allIds.length);
  assert.equal(new Set(cases.map(item => item.id)).size, cases.length);
  assert.ok(cases.length >= 6);
});

test('Five complete lessons each have an exercise and at least three available control questions', () => {
  assert.deepEqual(lessons.map(lesson => lesson.id), MODULE_IDS);
  for (const lesson of lessons) {
    assert.equal(lesson.exercise.module, lesson.id);
    assert.ok(questions.filter(question => question.module === lesson.id).length >= 3);
    assert.ok(lesson.goals.length > 0);
    assert.ok(lesson.concepts.length > 0);
    assert.ok(lesson.sections.length > 0);
    assert.ok(lesson.example.body && lesson.example.answer && lesson.example.explanation);
    assert.ok(lesson.mistake && lesson.summary);
  }
});

test('All instructional article references resolve to a dated official legal source', () => {
  const articleIds = [
    ...questions.map(question => question.article),
    ...lessons.flatMap(lesson => [lesson.article, lesson.exercise.article]),
    ...cases.map(item => item.question.article),
    ...glossary.map(item => item.article),
    35, 58, 59, 353, 354, 355, 356, 357,
  ];
  assert.match(LEGAL_CHECKED, /^\d{4}-\d{2}-\d{2}$/);
  for (const article of articleIds) {
    const source = sources[article];
    assert.ok(source, `Missing source for article ${article}`);
    assert.equal(source.article, article);
    assert.equal(new URL(source.url).hostname, 'lex.uz');
    assert.equal(source.verifiedAt, LEGAL_CHECKED);
    assert.ok(source.paragraphs.length > 0);
  }
});

test('Exam selection yields 15 unique questions and three per module for varied deterministic seeds', () => {
  const snapshot = JSON.stringify(questions);
  for (const seed of [0, 1, 49, 353, 20261207]) {
    const selected = selectExam(questions, seeded(seed));
    assert.equal(selected.length, 15);
    assert.equal(new Set(selected.map(question => question.id)).size, 15);
    for (const moduleId of MODULE_IDS) assert.equal(selected.filter(question => question.module === moduleId).length, 3);
    for (const question of selected) assert.ok(questions.includes(question));
  }
  assert.equal(JSON.stringify(questions), snapshot, 'Selecting an exam must not mutate the content bank');
});

test('Exam selection rejects insufficient module coverage and duplicate selected IDs', () => {
  assert.throws(() => selectExam(questions.filter(question => question.module !== 5)), /kamida 3/);
  const duplicateBank = questions.map(question => ({ ...question }));
  const first = duplicateBank.filter(question => question.module === 1).slice(0, 3);
  duplicateBank.filter(question => question.module === 2).slice(0, 3).forEach((question, index) => { question.id = first[index].id; });
  assert.throws(() => selectExam(duplicateBank, () => 0.999999), /Takrorlangan/);
});

test('Choice shuffling preserves stable IDs, object identity and the source order', () => {
  const choices = questions[0].choices;
  const before = choices.map(choice => choice.id);
  const shuffled = shuffle(choices, () => 0);
  assert.notDeepEqual(shuffled.map(choice => choice.id), before);
  assert.deepEqual(new Set(shuffled.map(choice => choice.id)), new Set(before));
  assert.deepEqual(choices.map(choice => choice.id), before);
  assert.notEqual(shuffled, choices);
  for (const choice of shuffled) assert.ok(choices.includes(choice));
});

test('Created exam stores complete answer-option orders without changing correct IDs', () => {
  const before = JSON.stringify(questions);
  const exam = createExam(questions);
  assert.equal(exam.questionIds.length, 15);
  assert.equal(new Set(exam.questionIds).size, 15);
  assert.deepEqual(exam.answers, {});
  assert.equal(exam.step, 0);
  for (const id of exam.questionIds) {
    const question = questions.find(item => item.id === id);
    assert.ok(question);
    assert.deepEqual(new Set(exam.orders[id]), new Set(question.choices.map(choice => choice.id)));
    assert.equal(exam.orders[id].length, 4);
    assert.ok(exam.orders[id].includes(question.correctId));
  }
  assert.equal(JSON.stringify(questions), before);
});

test('Grading all correct answers yields 15/15 and 3/3 for every module', () => {
  const exam = examFixture();
  exam.answers = Object.fromEntries(exam.questionIds.map(id => [id, questions.find(question => question.id === id).correctId]));
  const grade = gradeExam(exam, questions, '2026-12-07T05:15:00.000Z');
  assert.equal(grade.correct, 15);
  assert.equal(grade.total, 15);
  assert.equal(grade.finishedAt, '2026-12-07T05:15:00.000Z');
  for (const moduleId of MODULE_IDS) assert.deepEqual(grade.byModule[moduleId], { correct: 3, total: 3 });
});

test('Grading wrong or unanswered questions never awards a point', () => {
  const exam = examFixture();
  const blank = gradeExam(exam, questions);
  assert.equal(blank.correct, 0);
  assert.equal(blank.total, 15);
  exam.answers = Object.fromEntries(exam.questionIds.map(id => {
    const question = questions.find(item => item.id === id);
    return [id, question.choices.find(choice => choice.id !== question.correctId).id];
  }));
  const wrong = gradeExam(exam, questions);
  assert.equal(wrong.correct, 0);
  for (const moduleId of MODULE_IDS) assert.deepEqual(wrong.byModule[moduleId], { correct: 0, total: 3 });
});

test('Mixed grading uses selected answer IDs rather than option position or fixed scores', () => {
  const exam = examFixture();
  for (const [index, id] of exam.questionIds.entries()) {
    const question = questions.find(item => item.id === id);
    exam.orders[id] = [...exam.orders[id]].reverse();
    if (index % 2 === 0) exam.answers[id] = question.correctId;
    else exam.answers[id] = question.choices.find(choice => choice.id !== question.correctId).id;
  }
  const grade = gradeExam(exam, questions);
  assert.equal(grade.correct, 8);
  assert.equal(grade.total, 15);
  for (const moduleId of MODULE_IDS) {
    const moduleQuestions = exam.questionIds.filter(id => questions.find(question => question.id === id).module === moduleId);
    const expected = moduleQuestions.filter(id => exam.answers[id] === questions.find(question => question.id === id).correctId).length;
    assert.deepEqual(grade.byModule[moduleId], { correct: expected, total: 3 });
  }
});

test('Saved grading output owns its arrays/maps and does not silently accept a missing question', () => {
  const exam = examFixture();
  const id = exam.questionIds[0];
  const correctId = questions.find(question => question.id === id).correctId;
  exam.answers[id] = correctId;
  const result = gradeExam(exam, questions);
  exam.answers[id] = 'changed-after-grade';
  exam.questionIds.pop();
  assert.equal(result.answers[id], correctId);
  assert.equal(result.questionIds.length, 15);
  const invalid = examFixture();
  invalid.questionIds[0] = 'unknown-question';
  assert.throws(() => gradeExam(invalid, questions), /topilmadi/);
});

test('Fresh learner progress starts empty and does not share mutable state between learners', () => {
  const first = freshProgress();
  first.completedLessons.push(1);
  first.activities.push('lab-excess');
  first.practice.q1 = 'a';
  const second = freshProgress();
  assert.deepEqual(second.completedLessons, []);
  assert.deepEqual(second.activities, []);
  assert.deepEqual(second.practice, {});
  assert.deepEqual(second.attempts, []);
  assert.equal(second.exam, null);
});

test('Dates use explicit numeric day-month-year in Tashkent time', async () => { const {formatDate}=await import('../src/lib/learning.ts'); assert.equal(formatDate('2026-12-06T20:00:00Z'), '07.12.2026'); });

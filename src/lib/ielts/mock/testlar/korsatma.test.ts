import { test } from 'node:test';
import assert from 'node:assert/strict';
import { tozalaKorsatma, kalitlarniBelgila } from '../korsatma.ts';

test('"?, write" va bitta qatordagi TRUE/FALSE/NOT GIVEN ajratiladi', () => {
  const x = tozalaKorsatma('Do the following statements agree with the information given in Reading Passage 1?, write\nTRUE if the statement agrees with the information FALSE if the statement contradicts the information NOT GIVEN if there is no information on this');
  assert.equal(x, 'Do the following statements agree with the information given in Reading Passage 1?\nWrite\nTRUE if the statement agrees with the information\nFALSE if the statement contradicts the information\nNOT GIVEN if there is no information on this');
});

test('YES/NO bir qatorda va "write YES"', () => {
  assert.equal(tozalaKorsatma('Passage 3?, write YES if the statement agrees NO if it contradicts NOT GIVEN if it is impossible to say'),
    'Passage 3?\nWrite\nYES if the statement agrees\nNO if it contradicts\nNOT GIVEN if it is impossible to say');
});

test('yopishgan gaplar va tinish belgisi oldidagi bo\'sh joy', () => {
  assert.equal(tozalaKorsatma('Complete the sentences below.Choose NO MORE THAN THREE WORDS from the passage.'), 'Complete the sentences below.\nChoose NO MORE THAN THREE WORDS from the passage.');
  assert.equal(tozalaKorsatma('Choose TWO letters, A–E .\nWrite the correct letters.'), 'Choose TWO letters, A–E.\nWrite the correct letters.');
  assert.equal(tozalaKorsatma('Write the correct letter , A–G.'), 'Write the correct letter, A–G.');
});

test('to\'g\'ri matn o\'zgarmaydi', () => {
  const ok = 'Complete the notes below.\nChoose ONE WORD AND/OR A NUMBER from the passage for each answer.\nThe Morepork\nAppearance';
  assert.equal(tozalaKorsatma(ok), ok);
  assert.equal(tozalaKorsatma('Choose the correct letter, A, B, C or D.'), 'Choose the correct letter, A, B, C or D.');
  assert.equal(tozalaKorsatma('| | Amundsen | Scott\n| Transport |\nused dogs'), '| | Amundsen | Scott\n| Transport |\nused dogs');
  assert.equal(tozalaKorsatma('e.g. the U.K. economy'), 'e.g. the U.K. economy');
});

test('kalit so\'zlar qalin', () => {
  assert.equal(kalitlarniBelgila('Write<br>TRUE if a<br>NOT GIVEN if b'), 'Write<br><b>TRUE</b> if a<br><b>NOT GIVEN</b> if b');
});

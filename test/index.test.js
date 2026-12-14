import {test} from 'node:test';
import assert from 'node:assert/strict';
import {isCedula,isNaturalPersonRuc,normalizeMobile,formatUSD} from '../src/index.js';
test('cedula checksum with synthetic fixture', () => {
  assert.equal(isCedula('1300000004'), true);
  assert.equal(isCedula('1300000005'), false);
  assert.equal(isCedula('0000000000'), false);
  assert.equal(isCedula(null), false);
});
test('natural person RUC', () => {
  assert.equal(isNaturalPersonRuc('1300000004001'), true);
  assert.equal(isNaturalPersonRuc('1300000004000'), false);
});
test('mobile normalization', () => {
  assert.equal(normalizeMobile('099 000 0000'), '+593990000000');
  assert.equal(normalizeMobile('+593990000000'), '+593990000000');
  assert.equal(normalizeMobile('123'), null);
});
test('USD formatting', () => {
  assert.match(formatUSD(12.5), /12[,.]50/);
  assert.throws(() => formatUSD(Infinity), TypeError);
});

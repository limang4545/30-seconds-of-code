const {dayOfYear} = require('./_30s.js');

test('dayOfYear is a Function', () => {
  expect(dayOfYear).toBeInstanceOf(Function);
});
test('dayOfYear returns the correct day for Jan 1st', () => {
  expect(dayOfYear(new Date(2020, 0, 1))).toBe(1);
});
test('dayOfYear returns the correct day for Dec 31st of a leap year', () => {
  expect(dayOfYear(new Date(2020, 11, 31))).toBe(366);
});
test('dayOfYear returns the correct day for Dec 31st of a non-leap year', () => {
  expect(dayOfYear(new Date(2019, 11, 31))).toBe(365);
});
test('dayOfYear returns the correct day mid-year', () => {
  expect(dayOfYear(new Date(2020, 5, 15))).toBe(167);
});

const {solveRPN} = require('./_30s.js');

test('solveRPN is a Function', () => {
  expect(solveRPN).toBeInstanceOf(Function);
});
test('solveRPN returns the correct result', () => {
  expect(solveRPN('15 7 1 1 + - / 3 * 2 1 1 + + -')).toBe(5);
});
test('solveRPN handles exponentiation with ^', () => {
  expect(solveRPN('2 3 ^')).toBe(8);
});
test('solveRPN handles simple addition', () => {
  expect(solveRPN('3 4 +')).toBe(7);
});
test('solveRPN handles subtraction', () => {
  expect(solveRPN('10 3 -')).toBe(7);
});
test('solveRPN handles multiplication', () => {
  expect(solveRPN('5 6 *')).toBe(30);
});
test('solveRPN handles division', () => {
  expect(solveRPN('20 4 /')).toBe(5);
});
test('solveRPN throws on unrecognized symbol', () => {
  expect(() => solveRPN('3 4 %')).toThrow('% is not a recognized symbol');
});
test('solveRPN throws on invalid RPN expression', () => {
  expect(() => solveRPN('3 4 5 +')).toThrow('is not a proper RPN');
});

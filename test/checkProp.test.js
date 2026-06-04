const {checkProp} = require('./_30s.js');

test('checkProp is a Function', () => {
  expect(checkProp).toBeInstanceOf(Function);
});
test('checkProp returns a function that validates object properties', () => {
  const graterThan6 = checkProp(l => l > 6, 'length');
  expect(graterThan6({ length: 7 })).toBe(true);
  expect(graterThan6({ length: 5 })).toBe(false);
});
test('checkProp works with string properties', () => {
  const isAdmin = checkProp(val => val === 'admin', 'role');
  expect(isAdmin({ role: 'admin' })).toBe(true);
  expect(isAdmin({ role: 'user' })).toBe(false);
});
test('checkProp coerces to boolean', () => {
  const hasName = checkProp(val => val, 'name');
  expect(hasName({ name: '' })).toBe(false);
  expect(hasName({ name: 'John' })).toBe(true);
  expect(hasName({})).toBe(false);
});

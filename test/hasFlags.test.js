const {hasFlags} = require('./_30s.js');

test('hasFlags is a Function', () => {
  expect(hasFlags).toBeInstanceOf(Function);
});
test('hasFlags returns true when all flags are present', () => {
  const originalArgv = process.argv;
  process.argv = ['node', 'script.js', '--test', '--s', '--foo'];
  expect(hasFlags('test', 's', 'foo')).toBe(true);
  process.argv = originalArgv;
});
test('hasFlags returns false when a flag is missing', () => {
  const originalArgv = process.argv;
  process.argv = ['node', 'script.js', '--test'];
  expect(hasFlags('test', 'missing')).toBe(false);
  process.argv = originalArgv;
});
test('hasFlags auto-prefixes flags without dashes', () => {
  const originalArgv = process.argv;
  process.argv = ['node', 'script.js', '--verbose'];
  expect(hasFlags('verbose')).toBe(true);
  process.argv = originalArgv;
});
test('hasFlags handles flags already prefixed with dashes', () => {
  const originalArgv = process.argv;
  process.argv = ['node', 'script.js', '-d', '--verbose'];
  expect(hasFlags('-d', '--verbose')).toBe(true);
  process.argv = originalArgv;
});

const {createDirIfNotExists} = require('./_30s.js');
const fs = require('fs');
const path = require('path');

test('createDirIfNotExists is a Function', () => {
  expect(createDirIfNotExists).toBeInstanceOf(Function);
});
test('createDirIfNotExists creates a directory when it does not exist', () => {
  const dir = path.join(__dirname, '_tmp_test_dir');
  if (fs.existsSync(dir)) fs.rmdirSync(dir);
  createDirIfNotExists(dir);
  expect(fs.existsSync(dir)).toBe(true);
  fs.rmdirSync(dir);
});
test('createDirIfNotExists does not throw if directory already exists', () => {
  const dir = path.join(__dirname, '_tmp_test_dir2');
  if (!fs.existsSync(dir)) fs.mkdirSync(dir);
  expect(() => createDirIfNotExists(dir)).not.toThrow();
  fs.rmdirSync(dir);
});

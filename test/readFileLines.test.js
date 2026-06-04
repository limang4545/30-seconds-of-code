const {readFileLines} = require('./_30s.js');
const fs = require('fs');
const path = require('path');

test('readFileLines is a Function', () => {
  expect(readFileLines).toBeInstanceOf(Function);
});
test('readFileLines reads a file and returns an array of lines', () => {
  const tmpFile = path.join(__dirname, '_tmp_readFileLines.txt');
  fs.writeFileSync(tmpFile, 'line1\nline2\nline3');
  const result = readFileLines(tmpFile);
  expect(result).toEqual(['line1', 'line2', 'line3']);
  fs.unlinkSync(tmpFile);
});
test('readFileLines handles a single line file', () => {
  const tmpFile = path.join(__dirname, '_tmp_readFileLines2.txt');
  fs.writeFileSync(tmpFile, 'single line');
  const result = readFileLines(tmpFile);
  expect(result).toEqual(['single line']);
  fs.unlinkSync(tmpFile);
});
test('readFileLines handles empty file', () => {
  const tmpFile = path.join(__dirname, '_tmp_readFileLines3.txt');
  fs.writeFileSync(tmpFile, '');
  const result = readFileLines(tmpFile);
  expect(result).toEqual(['']);
  fs.unlinkSync(tmpFile);
});

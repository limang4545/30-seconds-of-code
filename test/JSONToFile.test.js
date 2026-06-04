const {JSONToFile} = require('./_30s.js');
const fs = require('fs');
const path = require('path');

test('JSONToFile is a Function', () => {
  expect(JSONToFile).toBeInstanceOf(Function);
});
test('JSONToFile calls fs.writeFile with correct arguments', () => {
  const writeSpy = jest.spyOn(fs, 'writeFile').mockImplementation(() => {});
  const obj = { a: 1, b: [2, 3] };
  JSONToFile(obj, 'testfile');
  expect(writeSpy).toHaveBeenCalledWith(
    'testfile.json',
    JSON.stringify(obj, null, 2)
  );
  writeSpy.mockRestore();
});

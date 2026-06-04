const {httpPut} = require('./_30s.js');

let mockXHR;
beforeEach(() => {
  mockXHR = {
    open: jest.fn(),
    send: jest.fn(),
    setRequestHeader: jest.fn(),
    onload: null,
    onerror: null
  };
  global.XMLHttpRequest = jest.fn(() => mockXHR);
});

test('httpPut is a Function', () => {
  expect(httpPut).toBeInstanceOf(Function);
});
test('httpPut does not throw errors', () => {
  expect(() => {
    httpPut('http://localhost', x => x, console.log);
    httpPut('http://localhost', x => x);
  }).not.toThrow(TypeError);
});
test('httpPut opens a PUT request with correct headers', () => {
  const callback = jest.fn();
  httpPut('http://example.com/api/1', '{"key":"val"}', callback);
  expect(mockXHR.open).toHaveBeenCalledWith('PUT', 'http://example.com/api/1', true);
  expect(mockXHR.setRequestHeader).toHaveBeenCalledWith('Content-type', 'application/json; charset=utf-8');
  expect(mockXHR.send).toHaveBeenCalledWith('{"key":"val"}');
});
test('httpPut calls callback on load', () => {
  const callback = jest.fn();
  httpPut('http://example.com/api/1', '{}', callback);
  mockXHR.onload();
  expect(callback).toHaveBeenCalledWith(mockXHR);
});
test('httpPut calls error handler on error', () => {
  const callback = jest.fn();
  const errHandler = jest.fn();
  httpPut('http://example.com/api/1', '{}', callback, errHandler);
  mockXHR.onerror();
  expect(errHandler).toHaveBeenCalledWith(mockXHR);
});

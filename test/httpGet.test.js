const {httpGet} = require('./_30s.js');

let mockXHR;
beforeEach(() => {
  mockXHR = {
    open: jest.fn(),
    send: jest.fn(),
    onload: null,
    onerror: null,
    responseText: '{"data": "test"}'
  };
  global.XMLHttpRequest = jest.fn(() => mockXHR);
});

test('httpGet is a Function', () => {
  expect(httpGet).toBeInstanceOf(Function);
});
test('httpGet does not throw errors', () => {
  expect(() => {
    httpGet('http://localhost', x => x, console.log);
    httpGet('http://localhost', x => x);
  }).not.toThrow(TypeError);
});
test('httpGet opens a GET request and sends it', () => {
  const callback = jest.fn();
  httpGet('http://example.com/api', callback);
  expect(mockXHR.open).toHaveBeenCalledWith('GET', 'http://example.com/api', true);
  expect(mockXHR.send).toHaveBeenCalled();
});
test('httpGet calls callback with responseText on load', () => {
  const callback = jest.fn();
  httpGet('http://example.com/api', callback);
  mockXHR.onload();
  expect(callback).toHaveBeenCalledWith('{"data": "test"}');
});
test('httpGet calls error handler on error', () => {
  const callback = jest.fn();
  const errHandler = jest.fn();
  httpGet('http://example.com/api', callback, errHandler);
  mockXHR.onerror();
  expect(errHandler).toHaveBeenCalledWith(mockXHR);
});

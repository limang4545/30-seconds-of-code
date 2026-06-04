const {httpDelete} = require('./_30s.js');

let mockXHR;
beforeEach(() => {
  mockXHR = {
    open: jest.fn(),
    send: jest.fn(),
    onload: null,
    onerror: null
  };
  global.XMLHttpRequest = jest.fn(() => mockXHR);
});

test('httpDelete is a Function', () => {
  expect(httpDelete).toBeInstanceOf(Function);
});
test('httpDelete does not throw errors', () => {
  expect(() => {
    httpDelete('http://localhost', x => x, console.log);
    httpDelete('http://localhost', x => x);
  }).not.toThrow(TypeError);
});
test('httpDelete opens a DELETE request and sends it', () => {
  const callback = jest.fn();
  httpDelete('http://example.com/api/1', callback);
  expect(mockXHR.open).toHaveBeenCalledWith('DELETE', 'http://example.com/api/1', true);
  expect(mockXHR.send).toHaveBeenCalled();
});
test('httpDelete calls callback on load', () => {
  const callback = jest.fn();
  httpDelete('http://example.com/api/1', callback);
  mockXHR.onload();
  expect(callback).toHaveBeenCalledWith(mockXHR);
});
test('httpDelete calls error handler on error', () => {
  const callback = jest.fn();
  const errHandler = jest.fn();
  httpDelete('http://example.com/api/1', callback, errHandler);
  mockXHR.onerror();
  expect(errHandler).toHaveBeenCalledWith(mockXHR);
});

const {httpPost} = require('./_30s.js');

let mockXHR;
beforeEach(() => {
  mockXHR = {
    open: jest.fn(),
    send: jest.fn(),
    setRequestHeader: jest.fn(),
    onload: null,
    onerror: null,
    responseText: '{"result": "ok"}'
  };
  global.XMLHttpRequest = jest.fn(() => mockXHR);
});

test('httpPost is a Function', () => {
  expect(httpPost).toBeInstanceOf(Function);
});
test('httpPost does not throw errors', () => {
  expect(() => {
    httpPost('http://localhost', x => x, console.log);
    httpPost('http://localhost', x => x);
  }).not.toThrow(TypeError);
});
test('httpPost opens a POST request with correct headers', () => {
  const callback = jest.fn();
  httpPost('http://example.com/api', '{"key":"val"}', callback);
  expect(mockXHR.open).toHaveBeenCalledWith('POST', 'http://example.com/api', true);
  expect(mockXHR.setRequestHeader).toHaveBeenCalledWith('Content-type', 'application/json; charset=utf-8');
  expect(mockXHR.send).toHaveBeenCalledWith('{"key":"val"}');
});
test('httpPost calls callback with responseText on load', () => {
  const callback = jest.fn();
  httpPost('http://example.com/api', '{}', callback);
  mockXHR.onload();
  expect(callback).toHaveBeenCalledWith('{"result": "ok"}');
});
test('httpPost calls error handler on error', () => {
  const callback = jest.fn();
  const errHandler = jest.fn();
  httpPost('http://example.com/api', '{}', callback, errHandler);
  mockXHR.onerror();
  expect(errHandler).toHaveBeenCalledWith(mockXHR);
});

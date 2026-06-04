const {runAsync} = require('./_30s.js');

test('runAsync is a Function', () => {
  expect(runAsync).toBeInstanceOf(Function);
});
test('runAsync returns a promise that resolves with worker data', () => {
  let onmessageHandler;
  const mockTerminate = jest.fn();
  global.Worker = jest.fn(function() {
    return {
      set onmessage(fn) { onmessageHandler = fn; },
      set onerror(fn) {},
      terminate: mockTerminate
    };
  });
  global.URL = { createObjectURL: jest.fn(() => 'blob://test') };
  global.Blob = jest.fn();

  const promise = runAsync(() => 42);
  onmessageHandler({ data: 42 });
  return promise.then(data => {
    expect(data).toBe(42);
    expect(mockTerminate).toHaveBeenCalled();
  });
});
test('runAsync rejects when worker encounters an error', () => {
  let onerrorHandler;
  const mockTerminate = jest.fn();
  global.Worker = jest.fn(function() {
    return {
      set onmessage(fn) {},
      set onerror(fn) { onerrorHandler = fn; },
      terminate: mockTerminate
    };
  });
  global.URL = { createObjectURL: jest.fn(() => 'blob://test') };
  global.Blob = jest.fn();

  const promise = runAsync(() => { throw new Error('fail'); });
  const error = new Error('worker error');
  onerrorHandler(error);
  return promise.catch(err => {
    expect(err).toBe(error);
    expect(mockTerminate).toHaveBeenCalled();
  });
});

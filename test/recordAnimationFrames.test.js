const {recordAnimationFrames} = require('./_30s.js');

beforeEach(() => {
  let rafId = 0;
  window.requestAnimationFrame = jest.fn(cb => {
    rafId++;
    setTimeout(cb, 0);
    return rafId;
  });
  window.cancelAnimationFrame = jest.fn();
});

test('recordAnimationFrames is a Function', () => {
  expect(recordAnimationFrames).toBeInstanceOf(Function);
});
test('recordAnimationFrames returns start and stop functions', () => {
  const result = recordAnimationFrames(jest.fn(), false);
  expect(result.start).toBeInstanceOf(Function);
  expect(result.stop).toBeInstanceOf(Function);
});
test('recordAnimationFrames with autoStart=true calls callback', done => {
  const callback = jest.fn(() => {
    if (callback.mock.calls.length >= 1) {
      result.stop();
      expect(callback).toHaveBeenCalled();
      done();
    }
  });
  const result = recordAnimationFrames(callback, true);
});
test('recordAnimationFrames with autoStart=false does not call callback until start()', () => {
  const callback = jest.fn();
  const result = recordAnimationFrames(callback, false);
  expect(callback).not.toHaveBeenCalled();
});
test('recordAnimationFrames stop() prevents further callbacks', done => {
  const callback = jest.fn(() => {
    result.stop();
  });
  const result = recordAnimationFrames(callback, true);
  setTimeout(() => {
    expect(callback.mock.calls.length).toBeLessThanOrEqual(2);
    expect(window.cancelAnimationFrame).toHaveBeenCalled();
    done();
  }, 50);
});

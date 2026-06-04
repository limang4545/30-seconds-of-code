const {throttle} = require('./_30s.js');

test('throttle is a Function', () => {
  expect(throttle).toBeInstanceOf(Function);
});
test('throttle returns a function', () => {
  let throttled = throttle(x => x, 100000);
  expect(throttled).toBeInstanceOf(Function);
  expect(throttled(10)).toBe(undefined);
});
test('throttle executes the function immediately on the first call', () => {
  jest.useFakeTimers();
  const fn = jest.fn();
  const throttled = throttle(fn, 1000);
  throttled();
  expect(fn).toHaveBeenCalledTimes(1);
  jest.useRealTimers();
});
test('throttle does not execute again within the wait period', () => {
  jest.useFakeTimers();
  const fn = jest.fn();
  const throttled = throttle(fn, 1000);
  throttled();
  throttled();
  throttled();
  expect(fn).toHaveBeenCalledTimes(1);
  jest.useRealTimers();
});
test('throttle schedules a trailing call via setTimeout', () => {
  jest.useFakeTimers();
  const fn = jest.fn();
  const throttled = throttle(fn, 1000);
  throttled();
  expect(fn).toHaveBeenCalledTimes(1);
  throttled();
  expect(jest.getTimerCount()).toBeGreaterThan(0);
  jest.useRealTimers();
});

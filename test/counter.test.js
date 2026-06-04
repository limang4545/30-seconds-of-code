const {counter} = require('./_30s.js');

test('counter is a Function', () => {
  expect(counter).toBeInstanceOf(Function);
});
test('counter does not throw errors', () => {
  expect(() => {
    document.body.appendChild(document.createElement('div'));
    counter('div', 1, 1000, 5, 2000);
    counter('div', 1000, 1, 5, 2000);
    counter('div', 1, 1000);
  }).not.toThrow(TypeError);
});
test('counter updates the element innerHTML over time', () => {
  jest.useFakeTimers();
  document.body.innerHTML = '<span id="cnt"></span>';
  counter('#cnt', 0, 10, 1, 1000);
  jest.advanceTimersByTime(200);
  const val = parseInt(document.querySelector('#cnt').innerHTML, 10);
  expect(val).toBeGreaterThanOrEqual(0);
  jest.advanceTimersByTime(2000);
  expect(document.querySelector('#cnt').innerHTML).toBe('10');
  jest.useRealTimers();
});
test('counter returns a timer id', () => {
  jest.useFakeTimers();
  document.body.innerHTML = '<span id="cnt2"></span>';
  const timer = counter('#cnt2', 0, 5, 1, 500);
  expect(typeof timer).toBe('number');
  clearInterval(timer);
  jest.useRealTimers();
});

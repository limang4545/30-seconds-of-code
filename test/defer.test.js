const {defer} = require('./_30s.js');

test('defer is a Function', () => {
  expect(defer).toBeInstanceOf(Function);
});
test('defer invokes the function after the current call stack clears', done => {
  let called = false;
  defer(() => {
    called = true;
    expect(called).toBe(true);
    done();
  });
  expect(called).toBe(false);
});
test('defer passes arguments to the deferred function', done => {
  defer((a, b) => {
    expect(a).toBe(1);
    expect(b).toBe('hello');
    done();
  }, 1, 'hello');
});

const {onUserInputChange} = require('./_30s.js');

test('onUserInputChange is a Function', () => {
  expect(onUserInputChange).toBeInstanceOf(Function);
});
test('onUserInputChange registers a touchstart listener', () => {
  const addSpy = jest.spyOn(document, 'addEventListener');
  const callback = jest.fn();
  onUserInputChange(callback);
  expect(addSpy).toHaveBeenCalledWith('touchstart', expect.any(Function));
  addSpy.mockRestore();
});
test('onUserInputChange calls callback with "touch" on touchstart', () => {
  const callback = jest.fn();
  onUserInputChange(callback);
  const event = new Event('touchstart');
  document.dispatchEvent(event);
  expect(callback).toHaveBeenCalledWith('touch');
});

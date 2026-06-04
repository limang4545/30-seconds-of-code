const {observeMutations} = require('./_30s.js');

test('observeMutations is a Function', () => {
  expect(observeMutations).toBeInstanceOf(Function);
});
test('observeMutations creates a MutationObserver and observes the element', () => {
  const mockObserve = jest.fn();
  const mockDisconnect = jest.fn();
  global.MutationObserver = jest.fn(() => ({
    observe: mockObserve,
    disconnect: mockDisconnect
  }));
  document.body.innerHTML = '<div id="target"></div>';
  const el = document.querySelector('#target');
  const callback = jest.fn();
  const observer = observeMutations(el, callback);
  expect(global.MutationObserver).toHaveBeenCalled();
  expect(mockObserve).toHaveBeenCalledWith(el, expect.objectContaining({
    childList: true,
    attributes: true,
    subtree: true
  }));
});
test('observeMutations merges custom options', () => {
  const mockObserve = jest.fn();
  global.MutationObserver = jest.fn(() => ({
    observe: mockObserve
  }));
  document.body.innerHTML = '<div id="target2"></div>';
  const el = document.querySelector('#target2');
  observeMutations(el, jest.fn(), { subtree: false });
  expect(mockObserve).toHaveBeenCalledWith(el, expect.objectContaining({
    childList: true,
    subtree: false
  }));
});

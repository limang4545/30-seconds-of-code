const {scrollToTop} = require('./_30s.js');

test('scrollToTop is a Function', () => {
  expect(scrollToTop).toBeInstanceOf(Function);
});
test('scrollToTop calls window.scrollTo when scroll position > 0', () => {
  Object.defineProperty(document.documentElement, 'scrollTop', {
    value: 100, writable: true, configurable: true
  });
  window.requestAnimationFrame = jest.fn();
  window.scrollTo = jest.fn();
  scrollToTop();
  expect(window.requestAnimationFrame).toHaveBeenCalled();
  expect(window.scrollTo).toHaveBeenCalled();
  Object.defineProperty(document.documentElement, 'scrollTop', {
    value: 0, writable: true, configurable: true
  });
});
test('scrollToTop does nothing when already at top', () => {
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
  window.scrollTo = jest.fn();
  scrollToTop();
  expect(window.scrollTo).not.toHaveBeenCalled();
});

const {smoothScroll} = require('./_30s.js');

test('smoothScroll is a Function', () => {
  expect(smoothScroll).toBeInstanceOf(Function);
});
test('smoothScroll calls scrollIntoView with smooth behavior', () => {
  document.body.innerHTML = '<div id="target"></div>';
  const el = document.querySelector('#target');
  el.scrollIntoView = jest.fn();
  smoothScroll('#target');
  expect(el.scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth' });
});

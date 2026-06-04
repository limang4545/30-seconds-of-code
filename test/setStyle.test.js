const {setStyle} = require('./_30s.js');

test('setStyle is a Function', () => {
  expect(setStyle).toBeInstanceOf(Function);
});
test('setStyle sets a CSS property on an element', () => {
  document.body.innerHTML = '<div id="target"></div>';
  const el = document.querySelector('#target');
  setStyle(el, 'color', 'red');
  expect(el.style.color).toBe('red');
});
test('setStyle overwrites existing style', () => {
  document.body.innerHTML = '<div id="target" style="color: blue;"></div>';
  const el = document.querySelector('#target');
  setStyle(el, 'color', 'green');
  expect(el.style.color).toBe('green');
});

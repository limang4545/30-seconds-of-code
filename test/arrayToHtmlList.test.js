const {arrayToHtmlList} = require('./_30s.js');

test('arrayToHtmlList is a Function', () => {
  expect(arrayToHtmlList).toBeInstanceOf(Function);
});
test('arrayToHtmlList appends list items to the specified element', () => {
  document.body.innerHTML = '<ul id="myList"></ul>';
  arrayToHtmlList(['a', 'b', 'c'], 'myList');
  const el = document.querySelector('#myList');
  expect(el.innerHTML).toBe('<li>a</li><li>b</li><li>c</li>');
});
test('arrayToHtmlList appends to existing content', () => {
  document.body.innerHTML = '<ul id="myList"><li>existing</li></ul>';
  arrayToHtmlList(['new'], 'myList');
  const el = document.querySelector('#myList');
  expect(el.innerHTML).toBe('<li>existing</li><li>new</li>');
});

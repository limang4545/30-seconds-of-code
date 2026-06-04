const {redirect} = require('./_30s.js');

test('redirect is a Function', () => {
  expect(redirect).toBeInstanceOf(Function);
});
test('redirect sets window.location.href when asLink is true', () => {
  delete window.location;
  window.location = { href: '', replace: jest.fn() };
  redirect('https://example.com', true);
  expect(window.location.href).toBe('https://example.com');
});
test('redirect calls window.location.replace when asLink is false', () => {
  delete window.location;
  window.location = { href: '', replace: jest.fn() };
  redirect('https://example.com', false);
  expect(window.location.replace).toHaveBeenCalledWith('https://example.com');
});

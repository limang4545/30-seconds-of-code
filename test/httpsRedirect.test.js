const {httpsRedirect} = require('./_30s.js');

test('httpsRedirect is a Function', () => {
  expect(httpsRedirect).toBeInstanceOf(Function);
});
test('httpsRedirect redirects http to https', () => {
  delete window.location;
  window.location = {
    protocol: 'http:',
    href: 'http://example.com/path',
    replace: jest.fn()
  };
  httpsRedirect();
  expect(window.location.replace).toHaveBeenCalledWith('https://example.com/path');
});
test('httpsRedirect does nothing if already on https', () => {
  delete window.location;
  window.location = {
    protocol: 'https:',
    href: 'https://example.com/path',
    replace: jest.fn()
  };
  httpsRedirect();
  expect(window.location.replace).not.toHaveBeenCalled();
});

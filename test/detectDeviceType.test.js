const {detectDeviceType} = require('./_30s.js');

test('detectDeviceType is a Function', () => {
  expect(detectDeviceType).toBeInstanceOf(Function);
});
test('detectDeviceType returns "Mobile" for mobile user agents', () => {
  Object.defineProperty(navigator, 'userAgent', {
    value: 'Mozilla/5.0 (iPhone; CPU iPhone OS 13_0 like Mac OS X)',
    writable: true,
    configurable: true
  });
  expect(detectDeviceType()).toBe('Mobile');
});
test('detectDeviceType returns "Desktop" for desktop user agents', () => {
  Object.defineProperty(navigator, 'userAgent', {
    value: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
    writable: true,
    configurable: true
  });
  expect(detectDeviceType()).toBe('Desktop');
});
test('detectDeviceType detects Android as Mobile', () => {
  Object.defineProperty(navigator, 'userAgent', {
    value: 'Mozilla/5.0 (Linux; Android 10; SM-G975F)',
    writable: true,
    configurable: true
  });
  expect(detectDeviceType()).toBe('Mobile');
});

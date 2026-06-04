const {createEventHub} = require('./_30s.js');

test('createEventHub is a Function', () => {
  expect(createEventHub).toBeInstanceOf(Function);
});
test('createEventHub returns an object', () => {
  let hub = createEventHub();
  expect(typeof hub).toBe('object');
  expect(typeof hub.hub).toBe('object');
  expect(hub.emit).toBeInstanceOf(Function);
  expect(hub.on).toBeInstanceOf(Function);
  expect(hub.off).toBeInstanceOf(Function);
  expect(hub.emit()).toBe(undefined);
  expect(hub.on()).toBe(undefined);
  expect(hub.off()).toBe(undefined);
});
test('createEventHub on/emit invokes handlers with data', () => {
  const hub = createEventHub();
  const handler = jest.fn();
  hub.on('test', handler);
  hub.emit('test', 'payload');
  expect(handler).toHaveBeenCalledWith('payload');
  expect(handler).toHaveBeenCalledTimes(1);
});
test('createEventHub supports multiple handlers for the same event', () => {
  const hub = createEventHub();
  const h1 = jest.fn();
  const h2 = jest.fn();
  hub.on('evt', h1);
  hub.on('evt', h2);
  hub.emit('evt', 42);
  expect(h1).toHaveBeenCalledWith(42);
  expect(h2).toHaveBeenCalledWith(42);
});
test('createEventHub off removes a handler', () => {
  const hub = createEventHub();
  const handler = jest.fn();
  hub.on('evt', handler);
  hub.off('evt', handler);
  hub.emit('evt', 'data');
  expect(handler).not.toHaveBeenCalled();
});
test('createEventHub off only removes the specified handler', () => {
  const hub = createEventHub();
  const h1 = jest.fn();
  const h2 = jest.fn();
  hub.on('evt', h1);
  hub.on('evt', h2);
  hub.off('evt', h1);
  hub.emit('evt', 'data');
  expect(h1).not.toHaveBeenCalled();
  expect(h2).toHaveBeenCalledWith('data');
});

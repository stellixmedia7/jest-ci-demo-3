const sum = require('./sum');

test('sum(2, 3) equals 5', () => {
  expect(sum(2, 3)).toBe(5);
});

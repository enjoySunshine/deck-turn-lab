const test = require('node:test');
const assert = require('node:assert');
const { transformRotate } = require('./');

test('a zero turn keeps the deck and its name', () => {
  const deck = {
    type: 'Feature',
    properties: { name: 'a' },
    geometry: { type: 'Polygon', coordinates: [[[0, 0], [2, 0], [2, 1], [0, 1], [0, 0]]] }
  };
  const out = transformRotate(deck, 0);
  assert.deepEqual(out.geometry.coordinates, deck.geometry.coordinates);
  assert.equal(out.properties.name, 'a');
});

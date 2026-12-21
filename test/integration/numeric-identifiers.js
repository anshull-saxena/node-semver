'use strict'

const { test } = require('tap')
const { compareIdentifiers, rcompareIdentifiers } = require('../../')

test('numeric identifier arguments retain numeric ordering', t => {
  for (const [a, b, expected] of [
    [-1, 0, -1],
    [0, -1, 1],
    [-2, -10, 1],
    [-10, -2, -1],
    [1e21, 2e20, 1],
    [2e20, 1e21, -1],
    [-2, -2, 0],
  ]) {
    t.equal(compareIdentifiers(a, b), expected, `${a} compared with ${b}`)
    t.equal(rcompareIdentifiers(a, b), -expected || 0, 'reverse numeric ordering')
  }
  t.end()
})

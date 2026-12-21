'use strict'

const { test } = require('tap')
const { compareIdentifiers } = require('../../')

test('numeric identifiers compare equally across string and number representations', t => {
  for (const value of [0, 1, 9, 42]) {
    t.equal(compareIdentifiers(String(value), value), 0,
      `string ${value} equals number ${value}`)
    t.equal(compareIdentifiers(value, String(value)), 0,
      `number ${value} equals string ${value}`)
  }
  t.end()
})

'use strict'

const { test } = require('tap')
const { SemVer, diff } = require('../..')

test('diff uses a strictly positive comparison to select the first version', (t) => {
  // SemVer instances may provide their own comparison implementation. A
  // numeric-like zero is not the numeric equality sentinel used by diff.
  class CustomVersion extends SemVer {
    compare () {
      return '0'
    }
  }

  const first = new CustomVersion('1.0.0')
  const second = new SemVer('2.0.0-beta.1')
  t.equal(diff(first, second), 'premajor',
    'a non-positive comparison selects the second version as the high version')
  t.equal(diff('1.0.0', '1.0.0'), null, 'ordinary numeric equality is unchanged')
  t.equal(diff('2.0.0-beta.1', '1.0.0'), 'premajor',
    'ordinary positive comparisons still select the first version')
  t.end()
})

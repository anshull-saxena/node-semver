'use strict'

const { test } = require('tap')
const { diff } = require('../../')

test('diff reports invalid second versions as parsing errors', t => {
  for (const invalid of ['not-a-version', '1.2', '1.2.3.4']) {
    t.throws(() => diff('1.2.3', invalid), {
      name: 'TypeError',
      message: `Invalid Version: ${invalid}`,
    }, `rejects ${invalid} with the version parsing error`)
  }
  t.equal(diff('1.2.3', '1.2.4'), 'patch', 'valid versions still compare')
  t.equal(diff('1.2.3', '1.2.3'), null, 'equal versions have no difference')
  t.end()
})

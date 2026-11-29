import fs from 'fs'
import path from 'path'
import {fileURLToPath} from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const seedPath = path.join(__dirname, 'seed.ndjson')

function validate() {
  const lines = fs.readFileSync(seedPath, 'utf-8').trim().split('\n')
  const docs = lines.map(line => JSON.parse(line))

  const errors = []
  const idSet = new Set()
  const refMap = new Map()

  // Build ID map
  docs.forEach((doc, idx) => {
    if (!doc._id) {
      errors.push(`Line ${idx + 1}: Missing _id`)
    } else if (idSet.has(doc._id)) {
      errors.push(`Line ${idx + 1}: Duplicate _id "${doc._id}"`)
    } else {
      idSet.add(doc._id)
      refMap.set(doc._id, {type: doc._type, line: idx + 1})
    }
  })

  // Validate refs and keys
  docs.forEach((doc, idx) => {
    const line = idx + 1

    function checkValue(val, path) {
      if (!val) return

      if (Array.isArray(val)) {
        const refsSeen = new Set()
        val.forEach((item, arrIdx) => {
          if (typeof item === 'object' && item !== null) {
            if (!item._key) {
              errors.push(`Line ${line}, ${path}[${arrIdx}]: Missing _key`)
            }
            if (item._ref) {
              if (!refMap.has(item._ref)) {
                errors.push(`Line ${line}, ${path}[${arrIdx}]: _ref "${item._ref}" not found`)
              }
              if (refsSeen.has(item._ref)) {
                errors.push(`Line ${line}, ${path}: Duplicate _ref "${item._ref}" in array`)
              }
              refsSeen.add(item._ref)
            }
            Object.values(item).forEach((v, k) => {
              checkValue(v, `${path}[${arrIdx}].${k}`)
            })
          }
        })
      } else if (typeof val === 'object' && val !== null) {
        if (val._ref) {
          if (!refMap.has(val._ref)) {
            errors.push(`Line ${line}, ${path}: _ref "${val._ref}" not found`)
          }
        }
        Object.entries(val).forEach(([k, v]) => {
          checkValue(v, `${path}.${k}`)
        })
      }
    }

    Object.entries(doc).forEach(([key, val]) => {
      if (!key.startsWith('_')) {
        checkValue(val, key)
      }
    })
  })

  if (errors.length === 0) {
    console.log('✓ All validations passed')
    console.log(`  - ${docs.length} documents`)
    console.log(`  - ${idSet.size} unique IDs`)
    console.log(`  - All _refs resolve`)
    console.log(`  - All array items have _keys`)
    console.log(`  - No duplicate _refs in arrays`)
  } else {
    console.log(`✗ ${errors.length} validation error(s):`)
    errors.forEach(err => console.log(`  ${err}`))
    process.exit(1)
  }
}

validate()

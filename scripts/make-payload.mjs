import { writeFileSync } from 'node:fs'

writeFileSync('payload.bin', Buffer.alloc(3 * 1024 * 1024, 'A'))
console.log('wrote payload.bin with size 3145728 bytes')

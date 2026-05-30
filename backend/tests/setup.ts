import { beforeAll, afterAll } from 'vitest'

beforeAll(() => {
  process.env.DATABASE_PATH = ':memory:'
})

afterAll(() => {
  delete process.env.DATABASE_PATH
})

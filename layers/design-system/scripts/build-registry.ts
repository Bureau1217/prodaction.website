import { emit } from './lib.ts'
import { outputs } from './registry-output.ts'

for (const [path, content] of Object.entries(await outputs())) emit(path, content)

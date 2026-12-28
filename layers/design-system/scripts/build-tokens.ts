import { emit } from './lib.ts'
import { outputs } from './tokens-output.ts'

for (const [path, content] of Object.entries(outputs())) emit(path, content)

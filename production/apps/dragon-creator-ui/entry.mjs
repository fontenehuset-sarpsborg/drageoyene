import { readOldText } from './library.mjs'
import { start } from './main.mjs'

void start(document.getElementById('app'), { old: readOldText() })

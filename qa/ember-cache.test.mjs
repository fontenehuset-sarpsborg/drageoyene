import {test} from 'node:test'
import {version} from '../studio/version-ember.cjs'
test('Viewer and opt-in battle keep independent, current cache versions',()=>version(true))

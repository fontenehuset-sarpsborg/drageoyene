import { profiles } from '../dragon-creator-model/index.mjs'
import { registerFits } from './index.mjs'

// Only the four current models have fittings. Other bodies in the review book
// need their own adapter, supported controls and exact layout before registration.
const known = {
  baby: ['baby', 'growth', 'b9ee9d84ef1768ae20e58808b0a968f152ca648c0e1487db64803f06b45d286b'],
  young: ['young', 'growth', '3becaf835444a99e484eaca48a2dae999eea964a87616174521a370b7e19041d'],
  adult: ['adult', 'growth', 'd0807eed550cffe193ff8f6300f6dd91f99b4ba42a6e0de434c359fc00290c26'],
  'adult-parts': ['adult', 'classic', 'f5fd67eb27a7e27f7aadfd562f8e6681d5a55a66c44f047d972ea47b3d2051dd'],
}
export const fitFor = registerFits(
  Object.entries(known).map(([profile, [stage, adapter, sha256]]) => ({
    architecture: 'classic',
    profile,
    stage,
    adapter,
    sha256,
    slots: ['horn', 'mane', 'ridge', 'tip', 'wing', 'foot'],
  })),
)
export const fitById = (id) => fitFor(profiles.find((p) => p.id === id))

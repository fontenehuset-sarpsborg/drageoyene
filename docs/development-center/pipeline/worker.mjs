// The control runs here, so a large model does not freeze the page.
import {validate} from './validate.mjs'
onmessage=async e=>{try{postMessage({ok:await validate(e.data)})}catch(x){postMessage({error:String(x?.message||x)})}}

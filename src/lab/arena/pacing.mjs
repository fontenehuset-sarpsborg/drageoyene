// Observe actual display intervals, before the animation time step is capped.
// A single costly shader compilation or one long task is not sustained load.
export function frameMonitor(){
  const sample=[]
  let warmup=2
  return {
    reset(){sample.length=0;warmup=2},
    add(ms){
      if(!Number.isFinite(ms)||ms<=0)return false
      if(warmup>0){warmup--;return false}
      sample.push(ms)
      if(sample.length>16)sample.shift()
      if(sample.length>=6&&sample.slice(-6).every(dt=>dt>=500))return true
      return sample.length===16&&sample.filter(dt=>dt>=160).length>=12&&
        sample.reduce((a,b)=>a+b,0)>=2500
    }
  }
}

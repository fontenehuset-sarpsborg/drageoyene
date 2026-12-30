'use strict'
// The child is sandboxed with an opaque origin. Only its channel receives data.
// The project connection stays in the top-level document.
window.receive = function receive(tool) {
  return new Promise((resolve, reject) => {
    if (window.parent === window || !location.hash.startsWith('#slot-')) {
      reject(new Error('Åpne visningen i Dev Studio.'))
      return
    }
    const channel = new MessageChannel()
    const timeout = setTimeout(() => {
      channel.port1.close()
      reject(new Error('Start på nytt fra Kveldslab.'))
    }, 15000)
    channel.port1.onmessage = event => {
      clearTimeout(timeout)
      channel.port1.close()
      resolve(event.data)
    }
    parent.postMessage({kind: 'evening-ready', tool, slot: location.hash.slice(1)}, new URL(location.href).origin, [channel.port2])
  })
}

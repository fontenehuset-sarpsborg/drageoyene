// Runs outside the app's own modules, so it can speak up when one of them never
// arrived. It changes nothing once a page is drawn.
(() => {
  const main = document.getElementById('main')
  const first = main && main.firstElementChild
  let told = false
  function help() {
    if (told || !first || !first.isConnected) return
    told = true
    const box = document.createElement('section'), title = document.createElement('h1')
    const text = document.createElement('p'), again = document.createElement('button')
    box.setAttribute('role', 'alert')
    title.textContent = 'Fikk ikke hentet siden'
    text.textContent = navigator.onLine === false
      ? 'Telefonen er uten nett. Det du har lagret, ligger trygt her. Prøv igjen når nettet er tilbake.'
      : 'En del av Dev Studio kom ikke fram. Det du har lagret, ligger trygt på denne enheten.'
    again.type = 'button'
    again.className = 'gold'
    again.textContent = 'Prøv igjen'
    again.onclick = () => location.reload()
    box.append(title, text, again)
    main.replaceChildren(box)
  }
  // The script element hears when any module it depends on could not be fetched.
  document.addEventListener('error', e => {
    if (e.target instanceof HTMLScriptElement && e.target.type === 'module') help()
  }, true)
  setTimeout(help, 15000)
})()

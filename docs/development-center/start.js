// Runs outside the app's own modules, so it can speak up when one of them never
// arrived. It changes nothing once a page is drawn.
(() => {
  const main = document.getElementById('main')
  const first = main && main.firstElementChild
  let box
  // Slow is not the same as broken: the page may still come, and then replaces this.
  function tell(broken) {
    const here = main && main.firstElementChild
    if (!first || (here !== first && here !== box)) return
    const title = document.createElement('h1')
    const text = document.createElement('p'), again = document.createElement('button')
    box = document.createElement('section')
    box.setAttribute('role', broken ? 'alert' : 'status')
    title.textContent = broken ? 'Fikk ikke hentet siden' : 'Dette tar lengre tid enn vanlig'
    text.textContent = navigator.onLine === false
      ? 'Telefonen er uten nett. Det du har lagret, ligger trygt her. Prøv igjen når nettet er tilbake.'
      : broken ? 'En del av Dev Studio kom ikke fram. Det du har lagret, ligger trygt på denne enheten.'
        : 'Siden hentes fortsatt. Det du har lagret, ligger trygt på denne enheten.'
    again.type = 'button'
    again.className = 'gold'
    again.textContent = 'Prøv igjen'
    again.onclick = () => location.reload()
    box.append(title, text, again)
    main.replaceChildren(box)
  }
  // The script element hears when any module it depends on could not be fetched.
  document.addEventListener('error', e => {
    if (e.target instanceof HTMLScriptElement && e.target.type === 'module') tell(true)
  }, true)
  setTimeout(() => tell(false), 15000)
})()

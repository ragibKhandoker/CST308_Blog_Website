// Decides when the opening animation in index.html ends and the website appears.
// To remove the animation, delete the "preloader" parts of index.html and the import in main.jsx.
const LONGEST_WAIT = 3000 // milliseconds: never keep a visitor on a slow connection longer than this

const wait = (ms) => new Promise((done) => setTimeout(done, ms))

export async function openPreloader() {
  const screen = document.getElementById('preloader')
  if (!screen) return
  // Visitors who turned off animations go straight to the website.
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return screen.remove()

  const tooLong = wait(LONGEST_WAIT)
  const font = document.fonts.load('600 20px "Newsreader Variable"').catch(() => {})
  await Promise.race([font, wait(800)])
  screen.classList.add('named')

  // Wait until the 4D cube is built and the first photo can be shown.
  const photo = document.querySelector('main img')?.decode().catch(() => {})
  await Promise.race([Promise.all([window.opening.built, photo]), tooLong])

  screen.classList.remove('named')
  screen.classList.add('open')
  document.documentElement.classList.add('opening')
  window.opening.open()
  await wait(1200)
  screen.remove()
  document.documentElement.classList.remove('opening')
}

// Opens the loading screen in index.html when the page is ready.
// To remove the animation, delete the "preloader" parts of index.html and the import in main.jsx.
const LONGEST_WAIT = 3500 // milliseconds: never keep a visitor on a slow connection longer than this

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

  // Wait until the rectangle is drawn and the first photo can be shown.
  const drawn = Promise.all(screen.querySelector('svg').getAnimations({ subtree: true }).map((animation) => animation.finished.catch(() => {})))
  const photo = document.querySelector('main img')?.decode().catch(() => {})
  await Promise.race([Promise.all([drawn, photo, wait(900)]), tooLong])

  screen.classList.remove('named') // the name fades out first
  await wait(220)
  screen.classList.add('open')
  await wait(950)
  screen.remove()
}

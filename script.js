const photos = document.querySelectorAll('.photo')
const viewer = document.querySelector('#viewer')
const viewerImage = viewer.querySelector('img')
const viewerText = viewer.querySelector('p')
const closeButton = viewer.querySelector('.viewer-close')

photos.forEach((photo, index) => {
  const rotate = index % 2 === 0 ? -1.8 : 1.8
  photo.style.setProperty('--rotate', `${rotate}deg`)
  photo.style.transitionDelay = `${(index % 6) * 55}ms`
})

const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible')
      }
    })
  },
  { threshold: 0.14 }
)

photos.forEach(photo => revealObserver.observe(photo))

function updateParallax () {
  const scrollY = window.scrollY
  const windowHeight = window.innerHeight

  photos.forEach((photo, index) => {
    const rect = photo.getBoundingClientRect()
    const center = rect.top + rect.height / 2
    const distance = center - windowHeight / 2
    const rowDirection = Math.floor(index / 3) % 2 === 0 ? 1 : -1
    const strength = 0.035 + (index % 3) * 0.012

    const x = Math.sin((scrollY + index * 80) * 0.003) * 7 * rowDirection
    const y = distance * strength * -1
    const rotate = (index % 2 === 0 ? -1.8 : 1.8) + distance * 0.0025

    photo.style.setProperty('--x', `${x}px`)
    photo.style.setProperty('--y', `${y}px`)
    photo.style.setProperty('--rotate', `${rotate}deg`)
  })
}

photos.forEach(photo => {
  photo.addEventListener('mousemove', event => {
    const rect = photo.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    const rotateX = (y / rect.height - 0.5) * -8
    const rotateY = (x / rect.width - 0.5) * 8

    photo.style.transform = `
      translate3d(var(--x), var(--y), 0)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      rotate(var(--rotate))
      scale(1.025)
    `
  })

  photo.addEventListener('mouseleave', () => {
    photo.style.transform = ''
  })

  photo.addEventListener('click', () => {
    const image = photo.querySelector('img')
    const caption = photo.querySelector('figcaption')

    viewerImage.src = image.src
    viewerImage.alt = image.alt
    viewerText.textContent = caption.textContent
    viewer.classList.add('open')
    document.body.style.overflow = 'hidden'
  })
})

function closeViewer () {
  viewer.classList.remove('open')
  document.body.style.overflow = ''
}

closeButton.addEventListener('click', closeViewer)

viewer.addEventListener('click', event => {
  if (event.target === viewer) {
    closeViewer()
  }
})

window.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    closeViewer()
  }
})

window.addEventListener('scroll', updateParallax, { passive: true })
window.addEventListener('resize', updateParallax)

updateParallax()

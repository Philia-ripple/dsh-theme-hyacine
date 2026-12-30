(() => {
  'use strict'
  const get = id => document.getElementById(id)
  const frame = get('garden')
  const media = get('media')
  const dialog = get('viewer')
  const photo = get('photo')
  const large = get('enlarge')
  const labels = {
    welcome:'风堇主题开屏与问候语',
    conversation:'寄给明天的明信片 · 对话与代码块示例',
    permission:'确认框上的风堇表情',
    settings:'背景、问候、开屏与切换动画的设置'
  }
  let hero = 'art'
  function updateHero() {
    // The sandbox has an opaque origin. Only a background enum crosses this boundary.
    frame.contentWindow?.postMessage({ event:'hyacine-background', hero }, '*')
  }
  function group(selector, action) {
    const buttons = Array.from(document.querySelectorAll(selector))
    buttons.forEach((button,index) => {
      button.addEventListener('click', () => {
        if (button.getAttribute('aria-pressed') === 'true') return
        for (const item of buttons) item.setAttribute('aria-pressed', String(item === button))
        action(button.dataset)
      })
      button.addEventListener('keydown', event => {
        const step = { ArrowLeft:-1, ArrowUp:-1, ArrowDown:1, ArrowRight:1 }[event.key]
        if (!step) return
        event.preventDefault()
        const next = buttons[(index + step + buttons.length) % buttons.length]
        next.focus({ preventScroll:true })
        next.click()
      })
    })
  }
  frame.addEventListener('load', updateHero)
  group('[data-hero]', data => { hero = data.hero; updateHero() })
  group('[data-photo]', data => {
    const key = data.photo
    photo.alt = labels[key]
    photo.src = 'docs/assets/' + key + '.webp'
    large.setAttribute('aria-label','放大截图，' + labels[key])
  })
  function open(title, child) {
    get('media-title').textContent = title
    media.replaceChildren(child)
    dialog.showModal()
  }
  large.addEventListener('click', () => {
    if (!dialog.showModal) return location.assign(photo.src)
    const img = new Image()
    img.src = photo.src
    img.alt = photo.alt
    open(img.alt, img)
  })
  get('film').addEventListener('click', event => {
    if (!dialog.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    const video = document.createElement('video')
    video.controls = true
    video.muted = true
    video.playsInline = true
    video.poster = 'docs/assets/cover.webp'
    video.src = event.currentTarget.href
    video.setAttribute('aria-label', '虹隽晨昏静音演示，依次展示问候、权限、输入框、思考风铃与签名彩蛋')
    open('虹隽晨昏 · 静音演示',video)
    video.play().catch(() => { video.controls = true })
  })
  function directFilm() {
    if (location.hash === '#film' && !dialog.open && dialog.showModal) get('film').click()
  }
  window.addEventListener('hashchange', directFilm)
  directFilm()
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close() })
  get('close').addEventListener('click', () => dialog.close())
  dialog.addEventListener('close', () => {
    const video = media.querySelector('video')
    if (video) {
      video.pause()
      video.removeAttribute('src')
      video.load()
    }
    media.replaceChildren()
    if (location.hash === '#film') history.replaceState(null, '', location.pathname + location.search)
  })
})()

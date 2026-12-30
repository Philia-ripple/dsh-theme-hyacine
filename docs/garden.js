// Render the same headline slot as the plugin in a sandboxed, network-free preview.
(() => {
  'use strict'
  const key = 'dsh-theme-hyacine/look'
  const memory = new Map([[key, JSON.stringify({ hero:'art', intro:'never', greeting:'noon-0' })]])
  const store = {
    getItem: k => memory.get(k) ?? null,
    setItem: (k, v) => memory.set(k, String(v)),
    removeItem: k => memory.delete(k)
  }
  Object.defineProperty(window, 'localStorage', { value:store, configurable:true })
  const slots = new Map()
  const host = {
    slots: {
      inject: (name, mount) => mount(),
      register: ({ name }, component) => slots.set(name, component)
    },
    theme: {
      getTheme: () => ({ active:{ colorScheme:'light' } }),
      overrideTokens: () => () => {}
    },
    inject: (_, mount) => mount(host),
    effect: fn => fn(),
    on: () => () => {}
  }
  // The one title component only needs a fragment, a class name and a mount ref.
  const refs = []
  const elements = {
    createElement(tag, props, ...children) {
      const el = document.createElement(tag)
      if (props?.className) el.className = props.className
      if (props?.ref) refs.push(() => props.ref(el))
      el.append(...children.filter(node => node != null))
      return el
    }
  }
  window.__ModuleLoader__ = {
    load({ factory }) {
      const plugin = factory(id => id === 'react' ? elements : {})
      plugin.apply(host)
      const render = slots.get('conversation.hero.headline')
      if (!render) return
      const wrapper = document.querySelector('.demo_titleGroup')
      wrapper.replaceChildren(render({ children:wrapper.firstElementChild }))
      refs.forEach(attach => attach())
    }
  }
  function changeBackground(hero) {
    if (!['sky','art'].includes(hero)) return
    const options = JSON.parse(store.getItem(key))
    store.setItem(key, JSON.stringify({ ...options, hero }))
    window.dispatchEvent(new StorageEvent('storage', { key }))
  }
  window.addEventListener('message', event => {
    if (event.source !== parent || event.data?.event !== 'hyacine-background') return
    changeBackground(event.data.hero)
  })
  const note = document.querySelector('textarea')
  const clear = document.querySelector('#clear')
  note.addEventListener('input', () => { clear.hidden = !note.value })
  clear.addEventListener('click', () => {
    note.value = ''
    note.focus()
    note.dispatchEvent(new Event('input', { bubbles:true }))
  })
})()

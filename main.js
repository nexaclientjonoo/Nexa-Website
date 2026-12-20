/* NEXA website — navigation, scroll effects, placeholder links and the hero starfield. No tracking, no external requests. */
(function () {
  document.documentElement.classList.remove('no-js')
  var cfg = window.NEXA_CONFIG || {}
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // Header style once the page scrolls
  var header = document.querySelector('.site-header')
  function onScroll() {
    if (header) header.classList.toggle('scrolled', window.scrollY > 12)
  }
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })

  // Mobile menu
  var toggle = document.querySelector('.menu-toggle')
  if (toggle) {
    toggle.addEventListener('click', function () {
      var open = document.body.classList.toggle('menu-open')
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false')
    })
    document.querySelectorAll('.nav-links a').forEach(function (a) {
      a.addEventListener('click', function () {
        document.body.classList.remove('menu-open')
        toggle.setAttribute('aria-expanded', 'false')
      })
    })
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && document.body.classList.contains('menu-open')) {
        document.body.classList.remove('menu-open')
        toggle.setAttribute('aria-expanded', 'false')
        toggle.focus()
      }
    })
  }

  // Download and Discord buttons: real links when configured, honest placeholders until then
  function wire(selector, url, readyLabel, waitingLabel) {
    document.querySelectorAll(selector).forEach(function (el) {
      var label = el.querySelector('[data-label]') || el
      if (url) {
        el.setAttribute('href', url)
        el.removeAttribute('aria-disabled')
        if (el.hasAttribute('data-external')) {
          el.setAttribute('target', '_blank')
          el.setAttribute('rel', 'noopener noreferrer')
        }
        if (el.hasAttribute('data-ready-label')) label.textContent = el.getAttribute('data-ready-label') || readyLabel
      } else {
        el.removeAttribute('href')
        el.setAttribute('aria-disabled', 'true')
        el.setAttribute('role', 'link')
        label.textContent = el.getAttribute('data-waiting-label') || waitingLabel
        el.addEventListener('click', function (e) {
          e.preventDefault()
        })
      }
    })
  }
  wire('[data-buy]', cfg.PURCHASE_URL, 'Buy NEXA', 'Not on sale yet')
  wire('[data-discord]', cfg.DISCORD_INVITE, 'Join the Discord', 'Invite coming soon')
  document.querySelectorAll('[data-price]').forEach(function (el) {
    if (cfg.PRICE) el.textContent = cfg.PRICE
    else if (!el.textContent.trim()) {
      el.textContent = 'Price coming soon'
      el.classList.add('pending')
    }
  })

  // Reveal on scroll
  var items = document.querySelectorAll('.reveal')
  if (!('IntersectionObserver' in window) || reduced) {
    items.forEach(function (el) {
      el.classList.add('in')
    })
  } else {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )
    items.forEach(function (el) {
      io.observe(el)
    })
  }

  // Year in the footer
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = String(new Date().getFullYear())
  })

  // Hero starfield: small gold and white stars drifting, gently twinkling
  var canvas = document.querySelector('.hero canvas')
  if (!canvas || reduced) return
  var ctx = canvas.getContext('2d')
  var stars = []
  var w = 0,
    h = 0,
    dpr = Math.min(window.devicePixelRatio || 1, 2)
  function resize() {
    w = canvas.clientWidth
    h = canvas.clientHeight
    canvas.width = w * dpr
    canvas.height = h * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    var count = Math.round((w * h) / 9000)
    stars = []
    for (var i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.3 + 0.3,
        s: Math.random() * 0.12 + 0.03,
        p: Math.random() * Math.PI * 2,
        gold: Math.random() < 0.35
      })
    }
  }
  resize()
  window.addEventListener('resize', resize)
  var visible = true
  new IntersectionObserver(function (e) {
    visible = e[0].isIntersecting
  }).observe(canvas)
  function draw(t) {
    if (visible && !document.hidden) {
      ctx.clearRect(0, 0, w, h)
      for (var i = 0; i < stars.length; i++) {
        var s = stars[i]
        s.y -= s.s
        if (s.y < -4) {
          s.y = h + 4
          s.x = Math.random() * w
        }
        var a = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t / 900 + s.p))
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fillStyle = s.gold ? 'rgba(231,193,93,' + a * 0.9 + ')' : 'rgba(255,255,255,' + a * 0.7 + ')'
        ctx.fill()
      }
    }
    requestAnimationFrame(draw)
  }
  requestAnimationFrame(draw)
})()

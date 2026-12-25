// Site search. WordPress used to answer searches on its server; this page does
// it in the browser from search-index.json, a list of the site's own pages.
;(function () {
  var box = document.getElementById('ffc-search-results')
  if (!box) return
  var query = (new URLSearchParams(location.search).get('s') || '').trim()
  Array.prototype.forEach.call(document.querySelectorAll('input[name="s"]'), function (i) {
    i.value = query
  })
  function plain(s) {
    return s
      .toLowerCase()
      .replace(/[\u2018\u2019]/g, "'")
      .replace(/[\u201c\u201d]/g, '"')
  }
  function el(tag, cls, text) {
    var n = document.createElement(tag)
    if (cls) n.className = cls
    if (text) n.textContent = text
    return n
  }
  function link(page, cls, text) {
    var a = el('a', cls, text)
    a.href = '../' + page.u
    return a
  }
  function excerpt(page) {
    var words = page.x.split(' ')
    return words.slice(0, 55).join(' ') + (words.length > 55 ? '...' : '')
  }
  function show(pages) {
    box.textContent = ''
    if (!pages.length) {
      box.appendChild(el('h1', 'not-found-title', 'No Results Found'))
      box.appendChild(
        el('p', '', 'The page you requested could not be found. Try refining your search, or use the navigation above to locate the post.')
      )
      return
    }
    pages.forEach(function (page) {
      var art = el('article', 'et_pb_post')
      var h = el('h2', 'entry-title')
      h.appendChild(link(page, '', page.t))
      art.appendChild(h)
      art.appendChild(el('p', '', excerpt(page)))
      box.appendChild(art)
    })
  }
  var phrase = plain(query)
  var terms = phrase.match(/"[^"]+"|[^\s",]+/g) || []
  terms = terms.map(function (t) {
    return t.replace(/"/g, '')
  })
  fetch('../search-index.json')
    .then(function (r) {
      return r.json()
    })
    .then(function (pages) {
      var hits = pages
        .filter(function (p) {
          var all = plain(p.t + ' ' + p.x)
          return terms.every(function (t) {
            return all.indexOf(t) !== -1
          })
        })
        .map(function (p, i) {
          var title = plain(p.t)
          var rank = title.indexOf(phrase) !== -1 ? 0 : 2
          if (
            rank &&
            terms.some(function (t) {
              return title.indexOf(t) !== -1
            })
          )
            rank = 1
          return { p: p, rank: rank, i: i }
        })
        .sort(function (a, b) {
          return a.rank - b.rank || a.i - b.i
        })
      show(
        hits.map(function (h) {
          return h.p
        })
      )
    })
    .catch(function () {
      box.textContent = 'The search could not load. Please use the menu above.'
    })
})()

// Turn the Vite output into a local HTML preview with no required server.
import { readFileSync, writeFileSync } from 'node:fs'
const text = (p) => readFileSync('dist' + p, 'utf8')
const html = text('/index.html')
const local = (s) =>
  s
    .replaceAll('/project-report.pdf', './public/project-report.pdf')
    .replaceAll(
      '/project-presentation.pdf',
      './public/project-presentation.pdf',
    )
    .replaceAll('/mark.svg', './public/mark.svg')
const page = html
  .replace(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/, (_, url) => {
    const css = text(url).replace(
      /url\((['"]?)(\/assets\/[^'")]+\.woff2?)\1\)/g,
      (_, q, path) => {
        const ext = path.split('.').at(-1)
        return (
          'url(data:font/' +
          ext +
          ';base64,' +
          readFileSync('dist' + path, 'base64') +
          ')'
        )
      },
    )
    return '<style>' + css + '</style>'
  })
  .replace(
    /<script type="module"[^>]*src="([^"]+)"[^>]*><\/script>/,
    (_, url) =>
      '<script type="module">' +
      text(url).replaceAll('</script', '<\\/script') +
      '</script>',
  )
if (page.includes('/assets/index-') || !page.includes('data:font/woff2'))
  throw new Error('Unexpected build layout')
writeFileSync('Preview.html', local(page))

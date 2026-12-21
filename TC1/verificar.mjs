import {readFileSync, existsSync} from 'node:fs';
import assert from 'node:assert/strict';
for (const ruta of ['', 'ideas/', 'sobre-mi/']) {
  const html = readFileSync('dist/' + ruta + 'index.html', 'utf8').split('</head>')[0];
  for (const campo of ['title','description','url','image']) {
    assert(html.includes('property="og:' + campo + '"'), ruta + campo);
  }
  for (const recurso of ['favicon.svg','favicon.ico','apple-touch-icon.png','favicon-96x96.png','site.webmanifest','og.jpg']) {
    assert(html.includes('/' + recurso) && existsSync('dist/' + recurso), recurso);
  }
  console.log('Verificada /' + ruta);
}

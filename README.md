# Nossa linha do tempo ♥

Um site com a nossa história em fotos: capa com coração de giz, linha do tempo para arrastar para o lado e, no final, uma mensagem especial.

## Como abrir

Abra o `index.html` em qualquer navegador (celular ou computador).

## Como trocar fotos ou legendas

- As fotos ficam na pasta `fotos/` (`01.jpg`, `02.jpg`, ...), na ordem da linha do tempo.
- As legendas e a ordem ficam no começo do arquivo `script.js`, na lista `FOTOS`.
- A mensagem final fica em `MENSAGEM_FINAL`, logo abaixo.
- A música de cada foto fica no campo `musica` da lista `FOTOS`: é o código que aparece depois de `/track/` no link de compartilhar do Spotify. Foto sem `musica` fica em silêncio, e a mensagem final continua com a música da última foto. Quem está logado no Spotify no navegador ouve a música inteira; os outros ouvem a prévia do Spotify, que recomeça sozinha.
- Depois de trocar fotos, aumente o número `VERSAO` no `script.js` e o `?v=` no `index.html`, para o celular não mostrar a versão antiga guardada.

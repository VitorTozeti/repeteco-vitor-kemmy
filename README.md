# 💌 Repeteco — Vitor & Kemmy

Site "brega e fofo" com os nossos momentos → **https://repeteco-vitor-kemmy.pages.dev**

## ✏️ Como editar (o jeito fácil)

| Quero mudar… | Arquivo |
|---|---|
| Textos, momentos, piadas, mapa, bilhetes, contadores | **`public/conteudo.js`** ← 99% das vezes é só aqui |
| Cores e visual | `public/estilo.css` (as cores ficam logo no topo, em `:root`) |
| Fotos | jogue a imagem em `public/fotos/` e escreva `"fotos/nome.jpg"` no `conteudo.js` |
| Estrutura da página | `public/index.html` (raramente precisa mexer) |

### Opção 1 — pelo navegador (sem instalar nada)
1. Abra o repositório no GitHub → `public/conteudo.js` → ícone de lápis ✏️.
2. Edite e clique em **Commit changes**.
3. Em ~1 minuto o site atualiza sozinho.

Ou aperte a tecla **`.`** na página do repositório: abre um editor tipo VS Code no navegador.

### Opção 2 — no PC de casa
```bash
git clone https://github.com/VitorTozeti/repeteco-vitor-kemmy.git
cd repeteco-vitor-kemmy
# edite public/conteudo.js e dê dois cliques em public/index.html para ver
git add . && git commit -m "atualiza momentos" && git push
```

## 🧩 Receitas rápidas
- **Novo momento:** copie um bloco `{ ... },` inteiro dentro de `momentos: [ ]` e troque os textos. A numeração é automática pela ordem.
- **Foto num momento:** `foto: "fotos/mirante.jpg",`
- **A foto juntos:** em `fotoJuntos`, `arquivo: "fotos/nos-dois.jpg",`
- **Nova piada:** `"nome do botão": "texto que aparece",`
- **Aspas dentro de um texto:** use `\"` — ex.: `"ela disse \"oi\""`

## 🆘 Quebrou? (página em branco)
Quase sempre é uma **vírgula ou aspas** faltando no `conteudo.js`. No navegador aperte **F12 → Console**: o erro mostra a linha. Se nada resolver, no GitHub abra o histórico do arquivo e volte a versão anterior.

## ☁️ Publicação
Cloudflare Pages ligado à branch `main`; o `wrangler.toml` publica a pasta `public/`. Cada push = site atualizado. O `_headers` pede para buscadores não indexarem (`noindex`).

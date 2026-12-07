# 💌 Repeteco — Vitor & Kemmy

Site "brega e fofo" com os nossos 10 momentos.

## Rodar localmente
Abra `public/index.html` no navegador.

## Publicar na Cloudflare
1. Cloudflare → **Workers & Pages** → **Create** → **Import a repository** → escolha `repeteco-vitor-kemmy`.
2. Projeto **Pages**, sem build command. O `wrangler.toml` já aponta a saída para `public/`.
3. Cada push na `main` publica de novo automaticamente.

O `_headers` pede para buscadores não indexarem o site (`noindex`). Para deixar só pra quem você quiser, ative **Cloudflare Access** no domínio do Worker.

> Alternativa sem build (Pages): Workers & Pages → Pages → Connect to Git, *Build output directory* = `public`.

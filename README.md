# 💙 Para Maria Clara

Site estático (HTML + Tailwind CSS compilado + JavaScript). Senha de entrada definida em `js/slides.js` (guardada como hash).

## Publicar no GitHub Pages (pelo navegador, sem instalar nada)

1. Em github.com, clique em **New repository**. Escolha um nome neutro (ex.: `lembrancas`) e deixe **Public** (Pages gratuito exige repositório público).
2. Na página do repositório: **uploading an existing file** → arraste **todo o conteúdo desta pasta** (`index.html`, `.nojekyll`, `css/`, `js/`, `assets/`). Mantenha a estrutura de pastas. Clique em **Commit changes**.
   - Se o navegador não subir as pastas, use o GitHub Desktop ou o terminal (abaixo).
3. **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `/ (root)` → Save**.
4. Aguarde 1 a 2 minutos. O link será `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

### Pelo terminal
```bash
git init && git add . && git commit -m "site"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/NOME-DO-REPOSITORIO.git
git push -u origin main
```

## Antes de entregar
- Abra o link no celular dela (ou no seu) e passe por todos os slides com o som ligado.
- iPhone: o volume das faixas não faz fade (limitação do iOS), a troca é direta.
- Confira o volume do celular/fones e o modo silencioso.
- Se mudar algo, edite os arquivos e suba de novo; o Pages atualiza em ~1 minuto (use Ctrl+F5 / recarregar sem cache).

## Onde editar
- Textos, fotos, frases, idiomas e músicas por slide: `js/slides.js`
- Cores e animações: `css/style.css`
- Trocar a senha: gere o SHA-256 da nova palavra em minúsculas e cole em `passHash` (`slides.js`).
  Ex. no terminal: `printf 'novasenha' | sha256sum`

## Aviso
Repositório público: qualquer pessoa com o link pode ver as fotos depois da senha (a senha é só uma barreira leve, não segurança real). Não divulgue o link.

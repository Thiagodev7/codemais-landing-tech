# Como publicar no GitHub Pages (Next.js export)

1. **Copie estes arquivos** para o seu repo (mesmos caminhos):
   - `next.config.mjs`
   - `.github/workflows/pages.yml`

2. Confirme que em `package.json` você tem:
   ```json
   {
     "scripts": { "build": "next build" }
   }
   ```

3. Commit e push na `main`:
   ```bash
   git add .
   git commit -m "chore: GitHub Pages config"
   git push origin main
   ```

4. Aguarde o workflow terminar. O link ficará:
   `https://SEU_USUARIO.github.io/NOME_DO_REPO/`

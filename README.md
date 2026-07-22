# EnergIA - Landing Page

Esta é a versão em React (Vite + Tailwind CSS + Three.js) da nova Landing Page para o projeto EnergIA.

## Sobre

Este projeto contém a página inicial (Landing Page) interativa, que inclui um fundo 3D animado usando WebGL (Three.js). A estrutura foi criada para ser performática e visualmente impressionante, superando as limitações visuais de templates estáticos comuns.

## Como integrar com o projeto Django

Existem algumas abordagens principais para integrar esta página no seu projeto Django:

### Opção 1: Build de Arquivos Estáticos (Recomendada)
1. Rode o comando `npm run build` neste repositório.
2. O Vite irá gerar uma pasta `dist/` contendo o `index.html` e uma pasta `assets/` com os arquivos CSS e JS compilados.
3. No seu projeto Django:
   - Copie o conteúdo da pasta `dist/assets/` para a sua pasta `static/` do Django.
   - Copie o conteúdo do `dist/index.html` e use como base para o seu template (ex: `templates/core/landing.html`), lembrando de ajustar as tags para usarem `{% static '...css/js' %}` do Django.
4. Dessa forma, você aproveita o HTML e as interações mantendo a estrutura de servir arquivos do Django.

### Opção 2: Integração via Iframe (Mais rápida)
1. Faça o deploy dessa aplicação React (por exemplo, na Vercel ou Netlify).
2. Na sua landing page do Django, coloque um `<iframe>` ocupando a tela toda (ou a parte desejada) chamando a URL onde esse projeto React foi hospedado.
3. Isso evita mexer na estrutura do projeto Django, mas pode dificultar interações entre a página Django e o React.

## Tecnologias Utilizadas
- **React (Vite)**
- **Tailwind CSS**
- **Three.js** (via WebGL) para os cubos animados
- **Lucide React** (para os ícones)

## Scripts

- `npm install` - Instala as dependências.
- `npm run dev` - Roda o projeto localmente na porta 3000.
- `npm run build` - Gera os arquivos estáticos de produção.

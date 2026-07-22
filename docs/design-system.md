# Design System - EnergIA (Landing Page)

Este documento contém o dicionário visual, as classes TailwindCSS e os padrões visuais extraídos da landing page existente.
Ele pode ser anexado a outras IAs como contexto visual ("Design System" em texto) para garantir que novas páginas sejam construídas exatamente com a mesma aparência.

## 1. Tipografia

A fonte primária utilizada em todo o projeto é **Inter** (`font-sans`).

*   **Heading 1:** `text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight`
*   **Heading 2:** `text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white`
*   **Heading 3:** `text-lg font-semibold text-slate-900 dark:text-white`
*   **Paragraph Large:** `text-lg sm:text-xl text-slate-600 dark:text-slate-400 leading-relaxed`
*   **Paragraph Small:** `text-sm text-slate-600 dark:text-slate-400 leading-relaxed`
*   **Badge Text:** `text-xs font-semibold`

---

## 2. Cores e Superfícies

### Backgrounds
*   **Fundo da Página (Body/Hero):** `bg-slate-50 dark:bg-slate-950`
*   **Fundo de Seções Brancas/Claras:** `bg-white dark:bg-slate-900`
*   **Fundo de Cards (Glass/Semitransparente):** `bg-slate-50 dark:bg-slate-800/50`

### Gradientes e Blur (Efeitos Visuais de Fundo)
*   **Marca Principal (Esmeralda para Ciano):** `bg-gradient-to-r from-emerald-500 to-cyan-500`
*   **Marca Secundária (Violeta para Fuchsia - IA):** `bg-gradient-to-br from-violet-500 to-fuchsia-500`
*   **Glow/Brilho de Fundo:** Criado utilizando elementos `absolute` fixos com blur alto e pouca opacidade. Exemplo de background esmeralda: `bg-emerald-500/10 dark:bg-emerald-500/8 rounded-full blur-3xl`.

### Bordas e Divisores
*   **Borda Padrão:** `border-slate-200 dark:border-slate-700/50`
*   **Hover - Acento Esmeralda:** `hover:border-emerald-300 dark:hover:border-emerald-500/30`
*   **Hover - Acento Violeta:** `hover:border-violet-300 dark:hover:border-violet-500/30`

### Texto com Gradiente (Highlights)
Utilizado para palavras em destaque nos títulos:
`bg-gradient-to-r from-emerald-500 to-cyan-500 bg-clip-text text-transparent`

---

## 3. Componentes de UI

### Botões Primários
*   **Base (Default):** `inline-flex items-center justify-center px-8 py-3.5 rounded-xl text-base font-semibold text-white bg-gradient-to-r from-emerald-500 to-cyan-500 shadow-lg shadow-emerald-500/25`
*   **Animação / Hover:** Adicione as classes `hover:opacity-90 active:scale-95 transition-all duration-150`

### Botões Secundários / Outline
*   **Base (Default):** `inline-flex items-center justify-center px-8 py-3.5 rounded-xl text-base font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm`
*   **Animação / Hover:** Adicione as classes `hover:bg-slate-50 dark:hover:bg-slate-700 active:scale-95 transition-all duration-150`

### Badges / Indicadores Visuais
*   **Pílula (Badge Base):** `inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/20`
*   **Ponto Pulsante (Indicador "Live"):**
    ```html
    <span class="relative flex h-2 w-2" aria-hidden="true">
      <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
      <span class="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
    </span>
    ```

### Feature Cards (Cartões de Conteúdo)
*   **Base do Card:** O contêiner pai deve ter `group relative flex flex-col gap-4 p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50 transition-all duration-200`
*   **Efeitos de Hover no Grupo (Ex: Cor Cyan):** `hover:border-cyan-300 dark:hover:border-cyan-500/30 hover:shadow-lg hover:shadow-cyan-500/5`
*   **Ícone do Card (Bloco Colorido):** `w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0` somado a um gradiente (`bg-gradient-to-br ...`).

---

## 4. Layout, Grid e Espaçamento

*   **Conteúdos Centralizados (Como o Hero):** `max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center`
*   **Conteúdos Extensos (Como Lista de Cards):** `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`
*   **Grid Padrão de 3 Colunas:** `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8`
*   **Espaçamento Vertical (Padding em Seções):** `py-20 sm:py-24` (Padrão) ou `py-20 sm:py-28 lg:py-36` (Maior, no Hero).

---

## 5. Motion e Interações

*   **Tempo de Transição Padrão:** `transition-all duration-150` ou `duration-200` (usados nos cards e botões).
*   **Efeito de Clique / Pressionar:** `active:scale-95` aplicado na maioria dos elementos clicáveis primários.
*   **Pulsar (Ping):** `animate-ping` combinado com um background para criar a ilusão de um "Sinal emitindo radar".

---

## 6. Estrutura (Nav e Footer)

### Navbar (Sticky Header)
*   **Base do Header:** `w-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800 sticky top-0 z-50`
*   **Logo Textual (EnergIA):**
    ```html
    <span class="text-lg font-bold bg-gradient-to-r from-emerald-500 to-cyan-500 bg-clip-text text-transparent">EnergIA</span>
    <span class="text-sm font-medium text-slate-500 dark:text-slate-400 whitespace-nowrap">· Smart Meter</span>
    ```
*   **Links de Navegação:** `text-sm font-medium text-slate-600 hover:text-emerald-600 dark:text-slate-300 dark:hover:text-emerald-400 transition-colors`
*   **Botões de Ícone (Ex: Dark Mode):** `p-2 rounded-lg text-slate-500 hover:text-slate-700 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-slate-200 dark:hover:bg-slate-800 transition-colors`

### Footer
*   **Base do Footer:** `bg-white border-t border-slate-200 dark:bg-slate-900 dark:border-slate-800`
*   **Texto Secundário (Copyright/Direitos):** `text-sm text-slate-500 dark:text-slate-400`

---

## 7. Elementos de Validação de Mercado & Preço

*   **Bloco Estatístico (Prova de Dor):** Números grandes em destaque (`text-5xl sm:text-6xl font-extrabold bg-gradient-to-r from-emerald-400 via-cyan-400 to-violet-400 bg-clip-text text-transparent`) acompanhados de descrição em `text-sm text-slate-300` e fonte citada em `text-xs font-mono text-slate-500`.
*   **Card de Ancoragem de Preço:** Container `bg-gradient-to-br from-slate-900 to-slate-950 border border-emerald-500/30 rounded-2xl` comparando o investimento a utilidades do dia a dia (ex: assinatura de streaming / Netflix).

---

## Regra Fundamental para Outras IAs:
Todas as classes devem, obrigatoriamente, ser acompanhadas de sua variante `dark:` pois o site depende integralmente do comportamento no tema escuro via Tailwind (`darkMode: 'class'`). Todo texto padrão deve ser `text-slate-900 dark:text-white` (ou `slate-600/400` para textos secundários). NUNCA utilize cores chapadas como `#000` ou `black`, utilize apenas a paleta Tailwind (slate, emerald, cyan, violet).

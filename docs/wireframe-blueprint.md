# Blueprint da Landing Page: Guia Estrutural e de Animação

Este documento funciona como um mapa para ajudar você a desenhar o esqueleto da nova página no papel (wireframing) e estruturar a Prova de Conceito (POC) em HTML que será apresentada à equipe. 

Ele atua em conjunto com o `design-system.md`: enquanto o Design System diz **como as coisas devem se parecer** (cores, fontes), este Blueprint dita **onde elas devem ficar e como devem se mover** usando referências avançadas como GSAP, Anime.js e 21st.dev.

---

## 1. Estrutura do Wireframe (O que desenhar no papel)

Pegue uma folha em branco e trace os seguintes blocos, de cima para baixo:

### Bloco 1: Cabeçalho (Header Fixo)
*   **Papel:** Uma linha fina grudada no topo.
*   **Visual (Design System):** Fundo de vidro (`backdrop-blur-sm` com `bg-slate-950/80`).
*   **Animação Sugerida:** Deslizar do topo de forma suave ao carregar a página.

### Bloco 2: Hero Section animado (O ponto focal da decisão da equipe)
Esta é a seção onde você vai plugar os componentes super estilosos do *21st.dev* ou *GSAP*.

> **⚠️ DECISÃO DE LAYOUT APROVADA (v2):** O Hero da próxima versão será **alinhado à esquerda** (`text-left`, conteúdo em coluna da esquerda), reservando o lado direito para o fundo 3D respirar. **NÃO use `text-center` nem `mx-auto` no bloco de texto do Hero.** Veja detalhes abaixo.

#### Layout do Hero v2 (Duas colunas)
*   **Coluna esquerda (~55%):** Badge + Título H1 + Subtítulo + CTAs — alinhados à esquerda (`text-left`).
*   **Coluna direita (~45%):** Ocupada visualmente pelo fundo 3D (sem elemento extra na marcação).
*   **Classes de container:** `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8` com `grid grid-cols-1 lg:grid-cols-2 gap-12 items-center`.

#### Fundo 3D: Wavy Cubes
*   **Repositório de referência:** [YnotMax/Wavy-Cubes-Hero-Background](https://github.com/YnotMax/Wavy-Cubes-Hero-Background)
*   **Tipo:** Canvas WebGL / Three.js com cubos ondulantes animados.
*   **Como integrar:** Montar o canvas como `absolute inset-0` dentro da section do Hero, com `z-index: 0`. O conteúdo textual fica em `relative z-10`.
*   **Importante:** O canvas 3D substitui as esferas de blur (`bg-emerald-500/10 blur-3xl`) que existem no Hero atual — elas devem ser **removidas** para não disputar atenção visual com o efeito 3D.
*   **Fallback:** Em dispositivos sem suporte a WebGL ou mobile, exibir o fundo com o gradiente de blur padrão do Design System (comportamento `@media (prefers-reduced-motion: reduce)` ou detecção de WebGL).

*   **Elementos Essenciais:**
    1.  Badge pequeno pulsando (Indicador "Tempo real").
    2.  Título massivo (Heading 1) — *Opção: "Cansado de se surpreender com a conta de luz?"* ou *"Enxergue sua energia em tempo real"*.
    3.  CTAs (Botões Primário e Secundário) — em `flex-row` desde mobile.
*   **Ideias de Animações para testar nas POCs:**
    *   **Tipografia (GSAP SplitText):** As palavras do título vêm de baixo para cima revelando-se de forma sequencial (*Text Reveal*).
    *   **Micro-interação (21st.dev):** Botões magnéticos que acompanham levemente o cursor do mouse.

### Bloco 2.5: Prova de Dor (Estatísticas de Impacto) 📊 *NOVO*
*   **Papel:** Uma faixa com 3 destaques numéricos validando a dor do consumidor com dados de pesquisas oficiais.
*   **Elementos:**
    *   **84%** dos brasileiros se surpreenderam com a conta de luz no último ano.
    *   **96%** querem previsibilidade nos custos de energia.
    *   **13%** monitoram o consumo ativamente.
*   **Visual:** Grid 3 colunas em fundo `bg-slate-900 border-slate-800`, números em `text-5xl font-extrabold text-emerald-400`.
*   **Fonte citada:** Pesquisa Futuro da Energia · LUZ / Futuros Possíveis (2.089 entrevistados).

### Bloco 3: Logo Ticker / Social Proof (Prova Social & Tech Stack)
*   **Papel:** Uma faixa estreita com carrossel contínuo de tecnologias e parceiros.
*   **Elementos:** Logos de tecnologias (Ex: Django, TimescaleDB, MQTT, ANEEL, Evolution API) desbotados em cinza (`text-slate-500`).
*   **Animação Sugerida:** Um carrossel horizontal infinito (*Marquee*) sem interrupções.

### Bloco 4: Features e Vantagens (Grid 3 Colunas)
*   **Papel:** Uma grade de cartões `bg-slate-800/50` destacando os pilares do produto.
*   **Animação Sugerida (GSAP ScrollTrigger):** À medida que o usuário rola a página, os cartões sofrem um efeito *Stagger*. Hover com bordas coloridas temáticas (⚡ Emerald, 🤖 Violet, 🔍 Cyan).

### Bloco 5: Destaque Inteligência Artificial (NILM & Forecast)
*   **Papel:** Seção dividida em 50% texto, 50% imagem/interativo.
*   **Ideia de Interação:** Gráfico de barras animado mostrando a projeção em barra violeta.

### Bloco 5.5: Assistente no WhatsApp
*   **Papel:** Demonstração do bot interagindo pelo chat.
*   **Visual:** Interface estilizada de mensagens WhatsApp com animação de pop-in sequencial.

### Bloco 6: Valor & Ancoragem de Preço 💰 *NOVO*
*   **Papel:** Quebrar objeção de custo antes do CTA final.
*   **Mensagem:** Previsibilidade e controle por menos que uma assinatura de streaming (Netflix).
*   **Visual:** Card central em destaque com selo de garantia e transparência.

### Bloco 7: CTA Final (Bottom)
*   **Papel:** O último grande convite antes do rodapé.
*   **Visual:** Título grande, fundo vibrante com gradiente, botão primário gigante.

---

## 2. Roteiro para construir o HTML de Apresentação (POC)

Como você quer que a equipe *escolha* as mudanças, o ideal é apresentar a estrutura combinando a **narrativa estratégica da equipe** com o **Design System e 3D**.

1.  Importe o Tailwind e as regras do `design-system.md`.
2.  Mantenha a identidade visual estritamente em Inter + Emerald/Cyan/Violet/Slate.
3.  Apresente as variações de Hero (alinhado à esquerda com canvas 3D).

---

## 3. Checklist para a Apresentação

1. [x] Estrutura da narrativa alinhada com arquétipos da marca (Mago + Cuidador).
2. [x] Inclusão das estatísticas de dor (84% surpresa, 96% previsibilidade).
3. [x] Ancoragem de preço "Menos que uma Netflix".
4. [x] Layout do Hero v2 alinhado à esquerda para comportar o background 3D Wavy Cubes.

# ⚡ EnergIA — Landing Page 3D & Design System (Smart Meter IoT)

Landing Page interativa em **React 19 + TypeScript + Tailwind CSS v4 + Three.js (WebGL) + Motion**, desenvolvida como contribuição voluntária de Front-End, UI/UX e Design System para a plataforma **EnergIA · Smart Meter IoT** (monitoramento inteligente e previsão de consumo elétrico).

> 🔗 **Acesse em produção:** [energia-psi.vercel.app](https://energia-psi.vercel.app)  
> 🎨 **Design System vivo (base de decisões do site):** [YnotMax/EnergIA-Design-System](https://github.com/YnotMax/EnergIA-Design-System) · [energ-ia-design-system.vercel.app](https://energ-ia-design-system.vercel.app)

---

## ✨ Principais Destaques Técnicos

- **Hero 3D Interativo em WebGL (`src/components/WavyCubesBackground.tsx`):** Cena 3D animada em tempo real com **Three.js**, parâmetros dinâmicos de ondas/presets e suporte nativo a alternância **Light / Dark Mode**.
- **Narrativa Orientada a Conversão (`docs/app-storyboard.md`):** Arquitetura visual estruturada nos arquétipos *Mago* (previsibilidade por dados/IA) e *Cuidador* (segurança financeira contra surpresas na fatura):
  1. **Hero 3D & Proposta de Valor** com Canvas WebGL performático;
  2. **Prova de Dor & Ticker Tecnológico** (impacto real na conta de luz + stack IoT/IA);
  3. **Benefícios & Funcionalidades** (`#beneficios` — telemetria em tempo real, forecasting e alertas via WhatsApp);
  4. **Prova Visual Analítica** (`#prova-visual` — gráficos SVG/gradientes interativos simulando consumo e projeção);
  5. **Captura / CTA** (`#cadastre-se`).
- **Design System Documentado (`docs/`):**
  - [`docs/design-system.md`](./docs/design-system.md) — Tokens tipográficos, paleta Slate/Emerald/Cyan e componentes base.
  - [`docs/wireframe-blueprint.md`](./docs/wireframe-blueprint.md) — Roteiro estrutural de blocos e especificação do Hero 3D.
  - [`docs/app-storyboard.md`](./docs/app-storyboard.md) — Jornada narrativa do usuário e diretrizes de comunicação.

---

## 🛠️ Stack Tecnológica

- **UI & Estado:** React 19 + TypeScript 5.8
- **3D & Gráficos:** Three.js (`^0.185`) via WebGL Canvas
- **Animações:** Motion (`^12`)
- **Estilização:** Tailwind CSS v4 + Lucide React
- **Build & Deploy:** Vite 6 + Vercel

---

## 🔗 Como Integrar com o Backend Django (EnergIA Core)

### Opção 1 — Build de Arquivos Estáticos *(Recomendada)*
1. Gere o bundle otimizado:
   ```bash
   npm run build
   ```
2. O Vite criará a pasta `dist/` contendo `index.html` e `dist/assets/` (CSS e JS minificados).
3. No projeto Django:
   - Copie `dist/assets/` para `static/` do Django;
   - Utilize `dist/index.html` como base do template (ex.: `templates/core/landing.html`), ajustando as referências para `{% static '...' %}`.

### Opção 2 — Integração Rápida via Deploy Independente
Hospede na Vercel (`energia-psi.vercel.app`) apontando o domínio principal da landing page e direcionando o botão de login/dashboard para o servidor Django.

---

## 🚀 Como Rodar Localmente

```bash
# 1. Instalar dependências
npm install

# 2. Iniciar servidor de desenvolvimento (porta 3000)
npm run dev

# 3. Gerar build de produção
npm run build
```

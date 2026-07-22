# Storyboard da Landing Page: Explicando a Aplicação EnergIA

Este documento traduz o funcionamento real da plataforma **EnergIA** em blocos visuais para a nova Landing Page. O objetivo aqui não é apenas pensar no "design", mas focar na **história do produto** e em como explicar o valor da aplicação para o usuário final de forma clara e atrativa.

Use este roteiro para alinhar com a equipe qual será a narrativa da página antes de focar nos efeitos de animação.

---

## 🎭 Tom de Voz & Arquétipos da Marca
A comunicação da EnergIA une dois arquétipos fundamentais:
*   **🧙‍♂️ O Mago (Previsão & Tecnologia):** Representa a inteligência artificial capaz de antecipar o que está por vir, transformando dados brutos de energia em previsões confiáveis.
*   **🛡️ O Cuidador (Segurança & Tranquilidade):** Dá propósito à tecnologia: oferece previsibilidade e segurança para o bem-estar das famílias e sustentabilidade dos negócios. A comunicação nunca termina na previsão, mas sim na **confiança**.

---

## A Jornada do Usuário (Estrutura Narrativa)

### 1. O Problema & A Promessa (Hero Section)
*   **O que explicar:** O usuário vive a ansiedade de não saber quanto virá na conta de luz. A promessa é dar controle total e eliminar surpresas.
*   **Títulos Sugeridos:**
    *   *Opção A (Provocativa):* "Cansado de se surpreender com a conta de luz?"
    *   *Opção B (Promessa):* "O controle total da sua energia, em tempo real e com Inteligência Artificial."
*   **Como visualizar no Hero:**
    *   Layout v2: Conteúdo alinhado à esquerda com fundo 3D (Wavy Cubes) respirando à direita.
    *   Badge pulsando: "Monitoramento IoT em tempo real".
    *   CTAs duplos: "Cadastre-se gratuitamente" + "Já tenho conta".

### 2. Prova de Dor (Estatísticas de Impacto) 📊 *NOVO*
*   **O que explicar:** Validar a dor do cliente com dados estatísticos reais de mercado, mostrando que ele não está sozinho.
*   **Dados Reais (Pesquisa Futuros Possíveis 2025 / Abradee IPEC):**
    *   **84%** dos brasileiros se surpreenderam com o valor da conta de luz no último ano.
    *   **96%** querem previsibilidade no custo da energia.
    *   **13%** monitoram o consumo ativamente.
*   **Como visualizar:**
    *   Grid de 3 destaques estatísticos em números gigantes (`text-5xl font-extrabold text-emerald-400`).

### 3. Como Funciona (A Mágica por trás - IoT & Smart Meter)
*   **O que explicar:** O usuário precisa entender que existe um hardware (Smart Meter) conectando a casa dele à nossa nuvem (via MQTT/TimescaleDB) de forma invisível e segura.
*   **Como visualizar:**
    *   Um diagrama animado simples: `Casa (Medidor) -> Nuvem (Nossa IA) -> Celular do Usuário`.
    *   **Texto-chave:** "Instalou, conectou, economizou. Sem obras, sem quebra-quebra. O Smart Meter envia leituras a cada 5 segundos direto para o seu painel."

### 4. O Poder da Inteligência Artificial (Core Features)
*   **O que explicar:** Mostrar que não somos apenas um gráfico de barras. A aplicação pensa pelo usuário (Arquétipo do Mago).
*   **Como visualizar (Grid de 3 blocos ou abas interativas):**
    1.  **Previsão de Fatura (Forecast):** Mostrar um gráfico projetando o valor exato da conta no final do mês. *Texto: "Saiba hoje quanto vai pagar no dia 10."*
    2.  **Identificação de Aparelhos (NILM):** Mostrar uma interface que "descobre" que a geladeira e o ar-condicionado estão ligados apenas lendo a curva de energia. *Texto: "Nossa IA descobre o que está ligado sem precisar de sensores nas tomadas."*
    3.  **Tarifas ANEEL:** Mostrar um alerta de "Bandeira Vermelha". *Texto: "Cálculo de custos inteligente, integrado direto com a ANEEL."*

### 5. O Assistente no WhatsApp (Engajamento & Cuidado)
*   **O que explicar:** O usuário não precisa abrir o app todo dia; a EnergIA vai até ele (Arquétipo do Cuidador).
*   **Como visualizar:**
    *   Um balão de chat animado simulando uma conversa de WhatsApp.
    *   **Exemplo de Chat:** 
        *   *Usuário:* "Quanto gastei hoje?"
        *   *Assistente IA:* "Você consumiu R$ 12,50 hoje. O ar-condicionado foi responsável por 40% desse valor."
    *   **Texto-chave:** "Receba alertas de consumo, bandeiras tarifárias e converse com a sua casa pelo WhatsApp."

### 6. Prova Visual do Painel Real 📸 *NOVO*
*   **O que explicar:** Tangibilizar o produto mostrando telas reais da aplicação web e do app Flet.
*   **Como visualizar:**
    *   Mockup de alta fidelidade do dashboard exibindo métricas vivas, gráficos de consumo e cards de status.

### 7. Valor & Ancoragem de Preço 💰 *NOVO*
*   **O que explicar:** Quebrar a objeção de preço demonstrando que a previsibilidade custa muito menos do que o valor economizado.
*   **Ancoragem:** *"Previsibilidade total por menos que o valor de uma assinatura de streaming (Netflix)."*
*   **Como visualizar:**
    *   Card de destaque com comparação direta de valor e botão claro de adesão.

### 8. Call to Action (Chamada para Ação Final)
*   **O que explicar:** É fácil começar e o acesso é imediato.
*   **Como visualizar:**
    *   Botão gigante de "Criar minha conta gratuita".
    *   Fundo vibrante (gradiente da marca) com destaque para "Cadastre-se em menos de 1 minuto. Cancele quando quiser."

---

## Como usar este Storyboard com a sua Equipe?

Ao invés de perguntar "Qual animação vocês preferem?", pergunte à equipe:
1.  **"O título do Hero deve ser a pergunta provocativa ('Cansado de se surpreender...') ou a promessa direta da IA?"**
2.  **"A seção estatística de 84% fica melhor logo abaixo do Hero ou antes do CTA final?"**
3.  **"A ancoragem de preço comparando com streaming transmite a simplicidade que queremos?"**

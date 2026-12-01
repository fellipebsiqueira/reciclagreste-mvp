# ReciclAgreste — Sistema de Gestão de Reciclagem (MVP)

**Instituição:** Instituto Federal de Pernambuco (IFPE) — Campus Garanhuns  
**Curso:** Análise e Desenvolvimento de Sistemas (ADS — 2º Período)  
**Disciplina:** Banco de Dados I — Prof. Paulo Perris  
**Discentes:** Raniel Honorato da Silva, Vinicius da Silva Tavares e Fellipe Branco de Siqueira  

---

## Testar o sistema online agora

Acesse diretamente pelo navegador (funciona no computador e no celular):  
👉 **https://fellipebsiqueira.github.io/reciclagreste-mvp/**

### Dados de acesso (Login — RF06)
Você pode clicar nos botões de entrada rápida na tela inicial ou digitar:
* **Administrador:** usuário `admin` | senha `1234`
* **Operador:** usuário `operador` | senha `1234`

---

## Como rodar sem internet (offline)
1. Baixe ou clone este repositório.
2. Abra a pasta e dê **dois cliques no arquivo `index.html`**. O sistema abre direto no navegador (Chrome, Edge ou Firefox), sem precisar instalar nada.

---

## Estrutura do Repositório

```text
reciclagreste-mvp/
├── index.html                           # Tela principal do MVP
├── styles.css                           # Visual botânico/ecológico e animações
├── app.js                               # Funcionalidades (RF01 a RF39), GPS e persistência local
├── database/
│   └── reciclagreste_mysql.sql          # Script SQL normalizado (12 tabelas + dados de Garanhuns/PE)
├── docs/
│   ├── DIAGRAMA_ATUAL_16-11-26.mwb      # Diagrama EER no MySQL Workbench
│   └── Requisitos_funcionais_e_casos_de_uso_-_Mini_Mundo.docx
└── README.md
```

---

## Principais Funcionalidades Implementadas

* **Dashboard inicial amigável:** indicadores clicáveis, atalhos rápidos, gráfico do ciclo de materiais (`Bruto Recebido → Triado → Tratado → Vendido`) e ordens de serviço recentes.
* **Tutorial opcional em 2 fases + Central de Ajuda (`? Ajuda`):**
  * **Fase 1 (Primeiros Cadastros):** ensina a cadastrar Cargos, Funcionários, Clientes e Terceiros (pode ser pulado a qualquer momento).
  * **Fase 2 (Utilizações):** oferecida após os cadastros iniciais, ensina a gerenciar Materiais, Ordens de Serviço, Consultas e Tabelas SQL.
* **Clientes PF, Clientes PJ e Terceiros (RF23–RF30 + `.mwb`):** cadastro completo com múltiplos endereços e telefones vinculados à tabela `Usuario`.
* **Funcionários, Cargos e Controle de Horários/Ponto (RF07–RF22 + `.mwb`):** gestão de cargos com salário base, equipe, contatos e registros de ponto (`Horarios` e `RegistrosDeHorarios`).
* **Materiais Recicláveis (RF31–RF34):** controle de peso, filtros por status e avanço de etapa em 1 clique.
* **Ordens de Serviço + Rota GPS para o Motorista (RF35–RF39):**
  * Coleta de Cliente (PF ou PJ), Locação de Caçamba (**validação automática exclusiva para Cliente PJ**), Recebimento de Terceiro e Venda de Material.
  * **Navegação GPS do Motorista:** ao abrir uma OS (ou clicar em **Rota GPS**), o motorista visualiza latitude/longitude do local, pode copiar ou ajustar as coordenadas e abrir a direção diretamente no **Google Maps** ou no **Waze**.
* **Visualizador do Banco de Dados (12 Tabelas + Exportar SQL):** exibe ao vivo todas as tabelas normalizadas e permite baixar um arquivo `.sql` com os dados criados durante a apresentação.

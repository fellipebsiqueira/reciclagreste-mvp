# ReciclAgreste — Sistema de Gestão de Reciclagem (MVP)

**Instituição:** Instituto Federal de Pernambuco (IFPE) — Campus Garanhuns  
**Curso:** Análise e Desenvolvimento de Sistemas (ADS — 2º Período)  
**Disciplina:** Banco de Dados I — Prof. Paulo Perris  
**Discentes:** Raniel Honorato da Silva, Vinicius da Silva Tavares e Fellipe Branco de Siqueira  

---

## Testar o sistema online agora

Acesse diretamente pelo navegador (funciona no computador e no celular):  
👉 **https://fellipebsiqueira.github.io/reciclagreste-mvp/**

### Dados de acesso (Login — RF06 + Teste de Permissões)
Você pode clicar nos botões de entrada rápida na tela inicial ou digitar:
* **Coordenador Operacional (Cargo Superior — Acesso Total):** `admin` / `1234`
* **Operador de Triagem (Cargo Operacional — Confirmações e Horários):** `operador` / `1234`
* **Motorista Coletor (Cargo Operacional — Rota GPS, Confirmar Coleta e Horários):** `carlos` / `1234`

> **Dica na apresentação:** dentro do sistema, clique em **Trocar** (no rodapé do menu lateral) para alternar entre qualquer funcionário e demonstrar em tempo real as diferenças de permissão!

---

## Níveis de Permissão (Cargos e Funcionários)
* **Cargo Superior (Coordenadores / Supervisores):** acesso total — pode **ver, criar, editar e apagar** Cargos, Funcionários, Endereços, Telefones, Clientes PF/PJ, Terceiros, Materiais e Ordens de Serviço.
* **Cargo Operacional (Demais cargos — Motoristas, Triagem, etc.):** pode **visualizar** todos os dados e realizar **confirmações simples**:
  1. **Serviços (OS):** abrir **Rota GPS** (Google Maps / Waze), iniciar serviço e **confirmar coleta feita** com pesagem real.
  2. **Materiais:** **confirmar triagem completa** (`Bruto Recebido → Triado → Tratado`) e atualizar peso efetivo.
  3. **Horários / Ponto:** **definir e editar horários de início e fim** (entrada, intervalo de almoço e saída).

---

## Mapa de Cobertura — Requisitos Funcionais (RF01 a RF39) e Casos de Uso (UC01 a UC39)

| Módulo | Requisitos / Casos de Uso | Onde demonstrar no MVP | Status |
| :--- | :--- | :--- | :---: |
| **1. Menus e Navegação** | RF01–RF05 / UC01–UC05 | Menu lateral + Dashboard inicial + sub-abas | ✅ 100% |
| **2. Autenticação** | RF06 / UC06 | Tela de Login com validação de usuário e senha | ✅ 100% |
| **3. Gestão de Cargos** | RF07–RF10 / UC07–UC10 | Funcionários & Cargos → **Cargos & Permissões** (busca por ID/nome, CRUD + nível de permissão) | ✅ 100% |
| **4. Gestão de Funcionários** | RF11–RF14 / UC11–UC14 | Funcionários & Cargos → **Funcionários** (busca por ID/nome/CPF/matrícula, CRUD + permissão + vínculo Cargo) | ✅ 100% |
| **5. Endereços e Telefones** | RF15–RF22 / UC15–UC22 | Botão **Contatos / Detalhes** em qualquer Funcionário (e também em Clientes PF/PJ e Terceiros) | ✅ 100% |
| **6. Clientes Pessoa Física** | RF23–RF26 / UC23–UC26 | Clientes & Terceiros → **Clientes PF** (busca por ID/nome/CPF, validação CPF único, CRUD completo) | ✅ 100% |
| **7. Clientes Pessoa Jurídica** | RF27–RF30 / UC27–UC30 | Clientes & Terceiros → **Clientes PJ** (busca por ID/nome/CNPJ, validação CNPJ único, CRUD completo) | ✅ 100% |
| **8. Materiais Recicláveis** | RF31–RF34 / UC31–UC34 | **Materiais Recicláveis** (busca/filtro por ID e `StatusMaterial`, pesagem, confirmar triagem completa, CRUD) | ✅ 100% |
| **9. Ordens de Serviço** | RF35–RF39 / UC35–UC39 | **Serviços (OS)** (Coleta PF/PJ, **Locação de Caçamba exclusiva PJ**, Recebimento Terceiro, Venda, Rota GPS, concluir com peso real e cancelar com justificativa) | ✅ 100% |
| **Extras do Diagrama `.mwb`** | 12 Tabelas + `Horarios` / `RegistrosDeHorarios` + `RECEBIMENTO_TERCEIRO` | **Horários Início/Fim**, **Terceiros / Coletores** e aba **Banco de Dados (SQL)** com exportação `.sql` | ✅ 100% |

---

## Como rodar sem internet (offline)
1. Baixe ou clone este repositório.
2. Abra a pasta e dê **dois cliques no arquivo `index.html`**.
3. Para importar no **MySQL Workbench**, abra `database/reciclagreste_mysql.sql`.

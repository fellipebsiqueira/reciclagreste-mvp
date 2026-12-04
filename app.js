/* ============================================================================
   ReciclAgreste — Lógica do MVP (Offline-Ready)
   IFPE Campus Garanhuns | ADS 2º Período | Banco de Dados I
   Cobre 100% dos RF01 a RF39, UC01 a UC39, 12 tabelas do .mwb,
   Rota GPS (Google Maps / Waze) e Controle de Permissões por Cargo/Funcionário
   ============================================================================ */

const STORAGE_KEY = 'reciclagreste_offline_db_v1';
const TUT_STORAGE_KEY = 'reciclagreste_offline_tut_v1';

function getSeedData() {
  const today = new Date().toISOString().slice(0, 10);
  return {
    nextIds: {
      Usuario: 9, Cargo: 4, Funcionario: 4, Endereco: 9, Telefone: 9,
      Horarios: 3, RegistrosDeHorarios: 4, tb_pessoa_fisica: 4,
      tb_pessoa_juridica: 3, material: 6, ordem_servico: 5
    },
    Usuario: [
      { idUsuario: 1, tipoUsuario: 'FUNCIONARIO', login: 'admin' },
      { idUsuario: 2, tipoUsuario: 'FUNCIONARIO', login: 'operador' },
      { idUsuario: 3, tipoUsuario: 'FUNCIONARIO', login: 'carlos' },
      { idUsuario: 4, tipoUsuario: 'CLIENTE_PF', login: null },
      { idUsuario: 5, tipoUsuario: 'CLIENTE_PF', login: null },
      { idUsuario: 6, tipoUsuario: 'CLIENTE_PJ', login: null },
      { idUsuario: 7, tipoUsuario: 'CLIENTE_PJ', login: null },
      { idUsuario: 8, tipoUsuario: 'TERCEIRO', login: null }
    ],
    Cargo: [
      { idCargo: 1, nomeCargo: 'Motorista Coletor', valorSalario: 2450.00, descricao: 'Executa rotas de coleta de recicláveis e entrega/retirada de caçambas.', nivelPermissao: 'OPERACIONAL' },
      { idCargo: 2, nomeCargo: 'Operador de Triagem', valorSalario: 1850.00, descricao: 'Separação, pesagem, classificação e preparo dos lotes recicláveis.', nivelPermissao: 'OPERACIONAL' },
      { idCargo: 3, nomeCargo: 'Coordenador Operacional', valorSalario: 3600.00, descricao: 'Coordena ordens de serviço, atendimento PF/PJ, equipe e vendas.', nivelPermissao: 'SUPERIOR' }
    ],
    Funcionario: [
      { idFuncionario: 1, nomeCompleto: 'Raniel Honorato da Silva', cpf: '11122233344', matricula: 'REC-001', email: 'raniel@reciclagreste.com.br', nivelPermissao: 'HERDAR_CARGO', Usuario_idUsuario: 1, Cargo_idCargo: 3 },
      { idFuncionario: 2, nomeCompleto: 'Vinicius da Silva Tavares', cpf: '22233344455', matricula: 'REC-002', email: 'vinicius@reciclagreste.com.br', nivelPermissao: 'HERDAR_CARGO', Usuario_idUsuario: 2, Cargo_idCargo: 2 },
      { idFuncionario: 3, nomeCompleto: 'Carlos Eduardo Bezerra', cpf: '33344455566', matricula: 'REC-003', email: 'carlos@reciclagreste.com.br', nivelPermissao: 'HERDAR_CARGO', Usuario_idUsuario: 3, Cargo_idCargo: 1 }
    ],
    tb_pessoa_fisica: [
      { id: 1, nome: 'Maria Aparecida Ferreira', data_nascimento: '1986-04-12', email: 'maria.ferreira@email.com', cpf: '44455566677', Usuario_idUsuario: 4 },
      { id: 2, nome: 'José Severino da Costa', data_nascimento: '1979-09-25', email: 'jose.costa@email.com', cpf: '55566677788', Usuario_idUsuario: 5 },
      { id: 3, nome: 'Antônio Marcos (Coletor Autônomo)', data_nascimento: '1983-02-18', email: 'antonio.coletor@email.com', cpf: '66677788899', Usuario_idUsuario: 8 }
    ],
    tb_pessoa_juridica: [
      { id: 1, nome: 'Supermercado Agreste Central Ltda', email: 'logistica@agrestecentral.com.br', cnpj: '12345678000190', Usuario_idUsuario: 6 },
      { id: 2, nome: 'Construtora Serra Verde S/A', email: 'obras@serraverde.com.br', cnpj: '98765432000155', Usuario_idUsuario: 7 }
    ],
    Endereco: [
      { idEndereco: 1, logradouro: 'Av. Santo Antônio', numero: '410', complemento: 'Sala 02', bairro: 'Centro', cidade: 'Garanhuns', estado: 'PE', cep: '55293000', latitude: -8.89074, longitude: -36.49661, Usuario_idUsuario: 1 },
      { idEndereco: 2, logradouro: 'Rua Dr. José Mariano', numero: '128', complemento: 'Casa', bairro: 'Heliópolis', cidade: 'Garanhuns', estado: 'PE', cep: '55295480', latitude: -8.88612, longitude: -36.48945, Usuario_idUsuario: 2 },
      { idEndereco: 3, logradouro: 'Rua dos Operários', numero: '88', complemento: '', bairro: 'Boa Vista', cidade: 'Garanhuns', estado: 'PE', cep: '55292110', latitude: -8.89843, longitude: -36.49328, Usuario_idUsuario: 3 },
      { idEndereco: 4, logradouro: 'Rua Dom José Adelino Dantas', numero: '215', complemento: 'Apto 102', bairro: 'Heliópolis', cidade: 'Garanhuns', estado: 'PE', cep: '55296010', latitude: -8.88489, longitude: -36.48672, Usuario_idUsuario: 4 },
      { idEndereco: 5, logradouro: 'Rua São Miguel', numero: '74', complemento: 'Casa B', bairro: 'Boa Vista', cidade: 'Garanhuns', estado: 'PE', cep: '55292320', latitude: -8.89695, longitude: -36.49114, Usuario_idUsuario: 5 },
      { idEndereco: 6, logradouro: 'Av. Rui Barbosa', numero: '950', complemento: 'Depósito Lateral', bairro: 'Heliópolis', cidade: 'Garanhuns', estado: 'PE', cep: '55296300', latitude: -8.88794, longitude: -36.48791, Usuario_idUsuario: 6 },
      { idEndereco: 7, logradouro: 'Rodovia BR-423', numero: 'Km 95', complemento: 'Galpão 04', bairro: 'Magano', cidade: 'Garanhuns', estado: 'PE', cep: '55294000', latitude: -8.89421, longitude: -36.51234, Usuario_idUsuario: 7 },
      { idEndereco: 8, logradouro: 'Rua Manoel Clemente', numero: '52', complemento: 'Ponto de Apoio', bairro: 'Aluísio Pinto', cidade: 'Garanhuns', estado: 'PE', cep: '55292550', latitude: -8.90215, longitude: -36.48653, Usuario_idUsuario: 8 }
    ],
    Telefone: [
      { idTelefone: 1, numeroTelefone: '87991011001', Usuario_idUsuario: 1 },
      { idTelefone: 2, numeroTelefone: '87991022002', Usuario_idUsuario: 2 },
      { idTelefone: 3, numeroTelefone: '87991033003', Usuario_idUsuario: 3 },
      { idTelefone: 4, numeroTelefone: '87998114422', Usuario_idUsuario: 4 },
      { idTelefone: 5, numeroTelefone: '87998225533', Usuario_idUsuario: 5 },
      { idTelefone: 6, numeroTelefone: '8737614000', Usuario_idUsuario: 6 },
      { idTelefone: 7, numeroTelefone: '8737628899', Usuario_idUsuario: 7 },
      { idTelefone: 8, numeroTelefone: '87999447711', Usuario_idUsuario: 8 }
    ],
    Horarios: [
      { idHorarios: 1, entrada: '07:30', saidaAlmoco: '12:00', voltaAlmoco: '13:30', saida: '17:30' },
      { idHorarios: 2, entrada: '08:00', saidaAlmoco: '12:00', voltaAlmoco: '13:00', saida: '17:00' }
    ],
    RegistrosDeHorarios: [
      { idRegistroHorario: 1, idHorarios: 1, data: today, Funcionario_idFuncionario: 1 },
      { idRegistroHorario: 2, idHorarios: 2, data: today, Funcionario_idFuncionario: 2 },
      { idRegistroHorario: 3, idHorarios: 1, data: today, Funcionario_idFuncionario: 3 }
    ],
    material: [
      { id_material: 1, tipo: 'Plástico PET Transparente', peso_kg: 145.5, status: 'TRIADO' },
      { id_material: 2, tipo: 'Papelão Ondulado Prensado', peso_kg: 380.0, status: 'TRATADO' },
      { id_material: 3, tipo: 'Latas de Alumínio', peso_kg: 62.75, status: 'VENDIDO' },
      { id_material: 4, tipo: 'Vidro Misto (Garrafas)', peso_kg: 95.2, status: 'BRUTO_RECEBIDO' },
      { id_material: 5, tipo: 'Sucata Metálica Ferrosa', peso_kg: 210.0, status: 'TRIADO' }
    ],
    ordem_servico: [
      { id_os: 1, data_abertura: today, data_conclusao: null, tipo: 'COLETA_CLIENTE', status: 'ABERTA', Funcionario_idFuncionario: 3, Usuario_idUsuario: 4, Endereco_idEndereco: 4, qtd_cacambas: null, prazo_locacao_dias: null, observacoes: 'Coleta residencial agendada para período da manhã.' },
      { id_os: 2, data_abertura: today, data_conclusao: null, tipo: 'LOCACAO_CACAMBA', status: 'EM_ANDAMENTO', Funcionario_idFuncionario: 3, Usuario_idUsuario: 7, Endereco_idEndereco: 7, qtd_cacambas: 2, prazo_locacao_dias: 15, observacoes: 'Caçambas 5m³ para obra na BR-423.' },
      { id_os: 3, data_abertura: today, data_conclusao: today, tipo: 'RECEBIMENTO_TERCEIRO', status: 'CONCLUIDA', Funcionario_idFuncionario: 2, Usuario_idUsuario: 8, Endereco_idEndereco: 8, qtd_cacambas: null, prazo_locacao_dias: null, observacoes: 'Lote entregue por coletor autônomo parceiro.' },
      { id_os: 4, data_abertura: today, data_conclusao: today, tipo: 'VENDA_MATERIAL', status: 'CONCLUIDA', Funcionario_idFuncionario: 1, Usuario_idUsuario: 6, Endereco_idEndereco: 6, qtd_cacambas: null, prazo_locacao_dias: null, observacoes: 'Venda de alumínio reciclado lote #03.' }
    ],
    ordem_servico_material: [
      { ordem_servico_id_os: 1, material_id_material: 4, peso_efetivo_kg: 95.2 },
      { ordem_servico_id_os: 3, material_id_material: 1, peso_efetivo_kg: 145.5 },
      { ordem_servico_id_os: 4, material_id_material: 3, peso_efetivo_kg: 62.75 }
    ]
  };
}

let db = loadDB();
let currentUser = null;
let currentRoute = 'dashboard';
let subTab = { people: 'PF', staff: 'FUNCIONARIOS', dbTable: 'Usuario' };
let filters = { peopleSearch: '', staffSearch: '', materialSearch: '', materialStatus: 'TODOS', osSearch: '', osType: 'TODOS', osStatus: 'TODOS' };

function migrateDB(data) {
  // Garante compatibilidade com bancos já salvos no localStorage antes das permissões
  (data.Cargo || []).forEach(c => {
    if (!c.nivelPermissao) {
      const n = (c.nomeCargo || '').toLowerCase();
      c.nivelPermissao = (n.includes('coordenador') || n.includes('supervisor') || n.includes('gerente') || n.includes('admin')) ? 'SUPERIOR' : 'OPERACIONAL';
    }
  });
  (data.Funcionario || []).forEach(f => {
    if (!f.nivelPermissao) f.nivelPermissao = 'HERDAR_CARGO';
  });
  return data;
}

function loadDB() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return migrateDB(JSON.parse(raw));
  } catch (e) {}
  return getSeedData();
}
function saveDB() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(db)); } catch (e) {}
}

// ============================================================================
// CONTROLE DE PERMISSÕES (CARGOS SUPERIORES VS OPERACIONAIS)
// ============================================================================
const PERMISSION_META = {
  SUPERIOR: {
    label: 'Cargo Superior (Acesso Total)',
    short: 'Superior • Total',
    desc: 'Pode ver, criar, editar e apagar todos os cadastros e ordens de serviço.',
    color: '#15803d'
  },
  OPERACIONAL: {
    label: 'Operacional (Confirmações e Horários)',
    short: 'Operacional',
    desc: 'Pode visualizar dados, confirmar coleta feita, confirmar triagem completa e definir horários de início e fim.',
    color: '#0d9488'
  }
};

function getCargoPermission(cargo) {
  return cargo && cargo.nivelPermissao === 'SUPERIOR' ? 'SUPERIOR' : 'OPERACIONAL';
}

function getFuncionarioEffectivePermission(func) {
  if (!func) return 'OPERACIONAL';
  if (func.nivelPermissao === 'SUPERIOR' || func.nivelPermissao === 'OPERACIONAL') {
    return func.nivelPermissao;
  }
  const cargo = db.Cargo.find(c => c.idCargo === func.Cargo_idCargo);
  return getCargoPermission(cargo);
}

function getCurrentPermission() {
  if (!currentUser) return 'OPERACIONAL';
  if (currentUser.idFuncionario) {
    const f = db.Funcionario.find(x => x.idFuncionario === currentUser.idFuncionario);
    if (f) return getFuncionarioEffectivePermission(f);
  }
  return currentUser.fallbackPermission || 'OPERACIONAL';
}

function isSuperior() {
  return getCurrentPermission() === 'SUPERIOR';
}

function requireSuperior(acao = 'esta ação') {
  if (isSuperior()) return true;
  showToast(`Permissão restrita: apenas Cargos Superiores (Coordenadores/Supervisores) podem ${acao}.`, 'warning');
  return false;
}

function renderPermissionBanner() {
  if (isSuperior()) return '';
  return `
    <div class="tip-bar fade-in" style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
      <span>
        <strong>Modo Operacional ativo:</strong> você pode <strong>visualizar</strong> todas as telas, <strong>confirmar coleta feita</strong> (Serviços/OS), <strong>confirmar triagem completa</strong> (Materiais) e <strong>definir horários de início e fim</strong> (Horários/Ponto). Criar, editar cadastros e apagar são exclusivos de <strong>Cargos Superiores</strong>.
      </span>
      <button class="btn btn-sm" onclick="openSwitchProfileModal()">Trocar para Cargo Superior</button>
    </div>
  `;
}

function updateUserBadgeUI() {
  if (!currentUser) return;
  const f = currentUser.idFuncionario ? db.Funcionario.find(x => x.idFuncionario === currentUser.idFuncionario) : null;
  const perm = getCurrentPermission();
  const cargoName = f ? getCargoName(f.Cargo_idCargo) : currentUser.role;
  document.getElementById('user-badge-name').textContent = f ? f.nomeCompleto : currentUser.name;
  document.getElementById('user-badge-role').textContent = `${cargoName} • ${perm === 'SUPERIOR' ? 'Acesso Total' : 'Operacional'}`;
}

// ============================================================================
// TUTORIAL INTERATIVO EM 2 FASES (OPCIONAL / PULÁVEL)
// ============================================================================
const TUTORIAL_PHASES = {
  1: {
    steps: [
      {
        route: 'dashboard',
        title: 'Bem-vindo ao ReciclAgreste! Vamos fazer um tour rápido?',
        desc: 'No Painel Inicial você acompanha os materiais e serviços. O botão "? Ajuda" fica sempre visível no topo. Este tutorial é opcional e pode ser pulado.',
        actionLabel: 'Ir para Cargos →',
        action: () => nextTutorialStep()
      },
      {
        route: 'staff', sub: 'CARGOS',
        title: 'Primeiro passo dos cadastros: Cargos e Permissões (RF07)',
        desc: 'Defina os Cargos, salários e o Nível de Permissão (Cargo Superior com acesso total ou Operacional para confirmações e horários).',
        actionLabel: '+ Novo Cargo',
        action: () => isSuperior() ? openCargoModal() : nextTutorialStep()
      },
      {
        route: 'staff', sub: 'FUNCIONARIOS',
        title: 'Segundo passo: Funcionários (RF11–RF22)',
        desc: 'Cadastre funcionários com cargo, permissão, matrícula, endereço e telefone. Também é possível gerenciar múltiplos contatos e horários de início/fim.',
        actionLabel: '+ Novo Funcionário',
        action: () => isSuperior() ? openFuncionarioModal() : nextTutorialStep()
      },
      {
        route: 'people', sub: 'PF',
        title: 'Terceiro passo: Clientes (PF/PJ) e Terceiros',
        desc: 'Cadastre Clientes PF, Empresas PJ (aptas a alugar caçambas) ou Terceiros/Coletores. Ao concluir esta etapa, ofereceremos o Tutorial 2!',
        actionLabel: '+ Novo Cliente / Terceiro',
        action: () => isSuperior() ? openPersonModal('PF') : finishTutorialPhase(1)
      }
    ]
  },
  2: {
    steps: [
      {
        route: 'materials',
        title: 'Utilização 1: Ciclo de Materiais Recicláveis (RF31–RF34)',
        desc: 'Registre lotes de recicláveis e confirme a triagem completa e o tratamento (Bruto Recebido → Triado → Tratado → Vendido) com um clique.',
        actionLabel: '+ Registrar Material',
        action: () => isSuperior() ? openMaterialModal() : nextTutorialStep()
      },
      {
        route: 'orders',
        title: 'Utilização 2: Ordens de Serviço e Rota GPS (RF35–RF39)',
        desc: 'Abra Coletas (PF/PJ), Locação de Caçamba (exclusiva PJ), Recebimento de Terceiro e Venda. Motoristas podem abrir a Rota GPS (Google Maps/Waze) e confirmar coleta feita!',
        actionLabel: '+ Abrir Nova OS',
        action: () => isSuperior() ? openOSModal() : nextTutorialStep()
      },
      {
        route: 'database',
        title: 'Utilização 3: Consultas Rápidas e 12 Tabelas SQL',
        desc: 'Use a busca global no topo e mostre aqui as 12 tabelas normalizadas do diagrama .mwb atualizadas em tempo real, com exportação SQL!',
        actionLabel: 'Finalizar Tutorial ✓',
        action: () => finishTutorialPhase(2)
      }
    ]
  }
};

let tutState = (() => {
  try { const r = localStorage.getItem(TUT_STORAGE_KEY); if (r) return JSON.parse(r); } catch (e) {}
  return { active: false, phase: 1, step: 0, phase1Done: false, phase2Done: false, dismissed: false };
})();
function saveTut() { try { localStorage.setItem(TUT_STORAGE_KEY, JSON.stringify(tutState)); } catch (e) {} }

function startTutorial(phase) {
  closeModal();
  tutState.active = true; tutState.phase = phase; tutState.step = 0; tutState.dismissed = false;
  saveTut(); applyTutorialStep();
}

function applyTutorialStep() {
  const banner = document.getElementById('tutorial-banner');
  if (!tutState.active) { banner.classList.add('hidden'); return; }
  const pObj = TUTORIAL_PHASES[tutState.phase];
  const stepObj = pObj.steps[tutState.step];
  if (!stepObj) { finishTutorialPhase(tutState.phase); return; }
  if (stepObj.sub) {
    if (stepObj.route === 'staff') subTab.staff = stepObj.sub;
    if (stepObj.route === 'people') subTab.people = stepObj.sub;
  }
  if (currentRoute !== stepObj.route) navigate(stepObj.route, false);
  else renderCurrentPage();

  document.getElementById('tut-badge').textContent = `Fase ${tutState.phase} • ${tutState.step + 1}/${pObj.steps.length}`;
  document.getElementById('tut-title').textContent = stepObj.title;
  document.getElementById('tut-desc').textContent = stepObj.desc;
  document.getElementById('tut-action-btn').textContent = stepObj.actionLabel;
  const isLast = tutState.step === pObj.steps.length - 1;
  document.getElementById('tut-next-btn').textContent = isLast ? (tutState.phase === 1 ? 'Concluir Fase 1 →' : 'Finalizar ✓') : 'Próximo passo →';
  banner.classList.remove('hidden');
}

function runTutorialStepAction() {
  const stepObj = TUTORIAL_PHASES[tutState.phase]?.steps[tutState.step];
  if (stepObj?.action) stepObj.action();
}
function nextTutorialStep() {
  const pObj = TUTORIAL_PHASES[tutState.phase];
  if (tutState.step < pObj.steps.length - 1) { tutState.step++; saveTut(); applyTutorialStep(); }
  else finishTutorialPhase(tutState.phase);
}
function skipTutorial() {
  tutState.active = false; tutState.dismissed = true; saveTut();
  document.getElementById('tutorial-banner').classList.add('hidden');
  showToast('Tutorial pausado. Reabra quando quiser no botão "Tutorial" ou "? Ajuda".', 'info');
}
function finishTutorialPhase(phase) {
  tutState.active = false;
  if (phase === 1) {
    tutState.phase1Done = true; saveTut();
    document.getElementById('tutorial-banner').classList.add('hidden');
    promptPhase2Tutorial();
  } else {
    tutState.phase2Done = true; saveTut();
    document.getElementById('tutorial-banner').classList.add('hidden');
    showToast('Parabéns! Você concluiu as duas fases do tutorial.', 'success');
  }
}
function notifyRegistrationCompleted(label) {
  if (tutState.active && tutState.phase === 1) {
    if (tutState.step >= TUTORIAL_PHASES[1].steps.length - 1) finishTutorialPhase(1);
    else { showToast(`${label} salvo! Avançando no tutorial.`, 'success'); nextTutorialStep(); }
  }
}
function promptPhase2Tutorial() {
  openModal('Cadastros iniciais concluídos!', 'Deseja ver agora o Tutorial 2 sobre as utilizações do sistema?', `
    <div style="background:var(--surface-alt); border:1px solid var(--border); border-radius:12px; padding:14px; font-size:13px;">
      <strong>No Tutorial 2 (3 passos rápidos) você aprenderá:</strong>
      <ul style="margin:8px 0 0; padding-left:18px; color:var(--ink-muted);">
        <li>Registrar e confirmar a triagem de <strong>Materiais Recicláveis</strong></li>
        <li>Abrir <strong>Ordens de Serviço</strong> e usar a <strong>Rota GPS</strong></li>
        <li>Fazer consultas rápidas e explorar as <strong>12 tabelas SQL</strong></li>
      </ul>
    </div>
    <div class="modal-foot">
      <button class="btn" onclick="closeModal()">Pular por agora</button>
      <button class="btn btn-primary" onclick="startTutorial(2)">Iniciar Tutorial 2 →</button>
    </div>
  `);
}
function openTutorialPicker() {
  openModal('Tutoriais Guiados (Opcionais)', 'Escolha uma fase para iniciar ou revisar. Você pode pular a qualquer momento.', `
    <div style="display:flex; flex-direction:column; gap:10px;">
      <div style="padding:14px; border:1px solid var(--border); border-radius:12px; display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
        <div>
          <strong>Fase 1: Primeiros Passos (Cadastros)</strong>
          <div class="text-muted" style="font-size:12px;">Cargos, Permissões, Funcionários, Clientes PF/PJ e Terceiros.</div>
        </div>
        <button class="btn btn-primary btn-sm" onclick="startTutorial(1)">Iniciar Fase 1</button>
      </div>
      <div style="padding:14px; border:1px solid var(--border); border-radius:12px; display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
        <div>
          <strong>Fase 2: Possíveis Utilizações (Serviços e SQL)</strong>
          <div class="text-muted" style="font-size:12px;">Materiais, Ordens de Serviço, Rota GPS, Consultas e 12 Tabelas.</div>
        </div>
        <button class="btn btn-sm" onclick="startTutorial(2)">Iniciar Fase 2</button>
      </div>
    </div>
  `);
}

// ============================================================================
// HELPERS E CONSTANTES
// ============================================================================
const MATERIAL_STATUS = {
  BRUTO_RECEBIDO: { label: 'Bruto Recebido', next: 'TRIADO', actionLabel: 'Confirmar Triagem Completa → Triado', color: '#c97a10' },
  TRIADO: { label: 'Triado', next: 'TRATADO', actionLabel: 'Confirmar Tratamento → Tratado', color: '#0d9488' },
  TRATADO: { label: 'Tratado', next: 'VENDIDO', actionLabel: 'Marcar como Vendido', color: '#1b7a4a' },
  VENDIDO: { label: 'Vendido', next: null, actionLabel: null, color: '#15803d' }
};
const OS_TYPES = {
  COLETA_CLIENTE: { label: 'Coleta de Cliente', short: 'Coleta', confirmBtn: 'Confirmar Coleta Feita' },
  LOCACAO_CACAMBA: { label: 'Locação de Caçamba', short: 'Caçamba PJ', confirmBtn: 'Confirmar Caçamba Concluída' },
  RECEBIMENTO_TERCEIRO: { label: 'Recebimento de Terceiro', short: 'Terceiro', confirmBtn: 'Confirmar Recebimento' },
  VENDA_MATERIAL: { label: 'Venda de Material', short: 'Venda', confirmBtn: 'Confirmar Venda' }
};
const OS_STATUS = {
  ABERTA: { label: 'Aberta', color: '#c97a10' },
  EM_ANDAMENTO: { label: 'Em Andamento', color: '#0d9488' },
  CONCLUIDA: { label: 'Concluída', color: '#15803d' },
  CANCELADA: { label: 'Cancelada', color: '#c2413b' }
};

function esc(s) { return s == null ? '' : String(s).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m])); }
function onlyDigits(v) { return String(v || '').replace(/\D/g, ''); }
function fmtCPF(v) { const d = onlyDigits(v).slice(0, 11); return d.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4') || d; }
function fmtCNPJ(v) { const d = onlyDigits(v).slice(0, 14); return d.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, '$1.$2.$3/$4-$5') || d; }
function fmtPhone(v) { const d = onlyDigits(v).slice(0, 11); return d.length === 11 ? d.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3') : (d.length === 10 ? d.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3') : d); }
function fmtCEP(v) { const d = onlyDigits(v).slice(0, 8); return d.replace(/(\d{5})(\d{3})/, '$1-$2') || d; }
function fmtMoney(v) { return Number(v || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }); }
function fmtKg(v) { return Number(v || 0).toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 3 }) + ' kg'; }
function fmtDateBR(iso) { if (!iso) return '—'; const p = iso.split('-'); return p.length === 3 ? `${p[2]}/${p[1]}/${p[0]}` : iso; }
function badge(text, color) { return `<span class="badge"><span class="badge-dot" style="background:${color}"></span>${esc(text)}</span>`; }

function getUserDisplayName(idUsuario) {
  if (!idUsuario) return 'Não informado';
  const func = db.Funcionario.find(f => f.Usuario_idUsuario === idUsuario);
  if (func) return `${func.nomeCompleto} (Funcionário)`;
  const u = db.Usuario.find(x => x.idUsuario === idUsuario);
  const pf = db.tb_pessoa_fisica.find(p => p.Usuario_idUsuario === idUsuario);
  if (pf) return pf.nome + (u?.tipoUsuario === 'TERCEIRO' ? ' (Terceiro)' : ' (PF)');
  const pj = db.tb_pessoa_juridica.find(p => p.Usuario_idUsuario === idUsuario);
  if (pj) return pj.nome + (u?.tipoUsuario === 'TERCEIRO' ? ' (Terceiro PJ)' : ' (PJ)');
  return `Usuário #${idUsuario}`;
}
function getCargoName(id) { return db.Cargo.find(c => c.idCargo === id)?.nomeCargo || 'Sem cargo'; }
function getFuncionarioName(id) { return db.Funcionario.find(f => f.idFuncionario === id)?.nomeCompleto || '—'; }
function getAddressesByUser(uid) { return db.Endereco.filter(e => e.Usuario_idUsuario === uid); }
function getPhonesByUser(uid) { return db.Telefone.filter(t => t.Usuario_idUsuario === uid); }
function getMaterialsByOS(id_os) {
  return db.ordem_servico_material.filter(l => l.ordem_servico_id_os === id_os)
    .map(l => ({ ...l, material: db.material.find(m => m.id_material === l.material_id_material) }))
    .filter(x => x.material);
}

function showToast(msg, type = 'success') {
  const colors = { success: '#15803d', error: '#c2413b', info: '#0d9488', warning: '#c97a10' };
  const el = document.createElement('div');
  el.className = 'toast fade-in';
  el.innerHTML = `<span class="badge-dot" style="background:${colors[type] || '#1b7a4a'}"></span><span>${esc(msg)}</span>`;
  document.getElementById('toast-container').appendChild(el);
  setTimeout(() => { el.style.opacity = '0'; el.style.transition = 'opacity 0.25s'; setTimeout(() => el.remove(), 260); }, 3600);
}
function openModal(title, sub, html) {
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-subtitle').textContent = sub || '';
  document.getElementById('modal-body').innerHTML = html;
  document.getElementById('modal-overlay').classList.remove('hidden');
}
function closeModal() { document.getElementById('modal-overlay').classList.add('hidden'); }
document.getElementById('modal-overlay').addEventListener('click', (e) => { if (e.target.id === 'modal-overlay') closeModal(); });

function confirmAction(title, msg, label, fn) {
  openModal(title, 'Confirmação necessária', `
    <p style="margin:0;">${esc(msg)}</p>
    <div class="modal-foot">
      <button class="btn" onclick="closeModal()">Cancelar</button>
      <button id="cfm-btn" class="btn btn-danger">${esc(label)}</button>
    </div>
  `);
  document.getElementById('cfm-btn').onclick = () => { closeModal(); fn(); };
}

// ============================================================================
// LOGIN (RF06) E TROCA RÁPIDA DE PERFIL PARA TESTAR PERMISSÕES
// ============================================================================
document.getElementById('login-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const u = document.getElementById('login-user').value.trim().toLowerCase();
  const p = document.getElementById('login-pass').value.trim();
  const err = document.getElementById('login-error');
  if ((u === 'admin' || u === 'operador' || u === 'carlos' || u === 'carlos.coleta') && p === '1234') {
    err.classList.add('hidden');
    completeLogin(u);
  } else {
    err.textContent = 'Credenciais inválidas. Use admin, operador ou carlos com a senha 1234.';
    err.classList.remove('hidden');
  }
});
function quickLogin(u) { document.getElementById('login-user').value = u; document.getElementById('login-pass').value = '1234'; completeLogin(u); }

function completeLogin(u) {
  const loginMap = { admin: 1, operador: 2, carlos: 3, 'carlos.coleta': 3 };
  const fid = loginMap[u] || 1;
  const f = db.Funcionario.find(x => x.idFuncionario === fid) || db.Funcionario[0];
  currentUser = {
    idFuncionario: f ? f.idFuncionario : null,
    name: f ? f.nomeCompleto : (u === 'admin' ? 'Raniel Honorato' : 'Operador'),
    role: f ? getCargoName(f.Cargo_idCargo) : (u === 'admin' ? 'Coordenador Operacional' : 'Operador'),
    fallbackPermission: u === 'admin' ? 'SUPERIOR' : 'OPERACIONAL'
  };
  document.getElementById('login-screen').classList.add('hidden');
  document.getElementById('app-shell').classList.remove('hidden');
  updateUserBadgeUI();
  renderNav(); navigate('dashboard');
  if (!tutState.phase1Done && !tutState.dismissed) startTutorial(1);
}

function switchActiveFuncionario(idFunc) {
  const f = db.Funcionario.find(x => x.idFuncionario === idFunc);
  if (!f) return;
  currentUser = {
    idFuncionario: f.idFuncionario,
    name: f.nomeCompleto,
    role: getCargoName(f.Cargo_idCargo),
    fallbackPermission: getFuncionarioEffectivePermission(f)
  };
  updateUserBadgeUI();
  closeModal();
  renderCurrentPage();
  const perm = getCurrentPermission();
  showToast(`Perfil ativo: ${f.nomeCompleto} (${PERMISSION_META[perm].short})`, 'info');
}

function openSwitchProfileModal() {
  openModal(
    'Trocar Perfil de Acesso (Testar Permissões)',
    'Selecione qualquer funcionário cadastrado para testar as permissões definidas no Cargo ou no Funcionário.',
    `
    <div style="display:flex; flex-direction:column; gap:10px;">
      ${db.Funcionario.map(f => {
        const perm = getFuncionarioEffectivePermission(f);
        const active = currentUser && currentUser.idFuncionario === f.idFuncionario;
        return `
          <button onclick="switchActiveFuncionario(${f.idFuncionario})" class="btn" style="justify-content:space-between; width:100%; border-radius:14px; padding:12px 14px; text-align:left; ${active ? 'border-color:var(--primary); background:var(--primary-soft);' : ''}">
            <div>
              <div class="fw-bold">${esc(f.nomeCompleto)} ${active ? '(Ativo)' : ''}</div>
              <div class="text-muted" style="font-size:11.5px; font-weight:500;">${esc(getCargoName(f.Cargo_idCargo))} • Matrícula ${esc(f.matricula)}</div>
            </div>
            ${badge(PERMISSION_META[perm].short, PERMISSION_META[perm].color)}
          </button>`;
      }).join('')}
    </div>
    `
  );
}

function logout() {
  currentUser = null;
  document.getElementById('app-shell').classList.add('hidden');
  document.getElementById('login-screen').classList.remove('hidden');
}

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Início (Dashboard)', desc: 'Resumo e atalhos rápidos' },
  { id: 'people', label: 'Clientes & Terceiros', desc: 'PF, PJ e Coletores' },
  { id: 'staff', label: 'Funcionários & Cargos', desc: 'Equipe, permissões e ponto' },
  { id: 'materials', label: 'Materiais Recicláveis', desc: 'Estoque, pesagem e triagem' },
  { id: 'orders', label: 'Serviços (OS)', desc: 'Coleta, caçamba PJ, rota GPS' },
  { id: 'database', label: 'Banco de Dados (SQL)', desc: '12 tabelas do diagrama .mwb' }
];

function renderNav() {
  document.getElementById('main-nav').innerHTML = NAV_ITEMS.map(item => `
    <button class="nav-item ${currentRoute === item.id ? 'active' : ''}" onclick="navigate('${item.id}')">
      <div style="min-width:0;">
        <div class="nav-item-label truncate">${item.label}</div>
        <div class="nav-item-desc truncate">${item.desc}</div>
      </div>
    </button>
  `).join('');
}
function toggleMobileSidebar(open) {
  document.getElementById('sidebar').classList.toggle('open', open);
  document.getElementById('sidebar-backdrop').classList.toggle('hidden', !open);
}
function navigate(route, closeMob = true) {
  currentRoute = route;
  const info = NAV_ITEMS.find(i => i.id === route) || NAV_ITEMS[0];
  document.getElementById('page-title').textContent = info.label;
  document.getElementById('page-subtitle').textContent = info.desc;
  if (closeMob) toggleMobileSidebar(false);
  renderNav(); renderCurrentPage();
}
function renderCurrentPage() {
  updateUserBadgeUI();
  const el = document.getElementById('page-content');
  if (currentRoute === 'dashboard') el.innerHTML = renderDashboard();
  else if (currentRoute === 'people') el.innerHTML = renderPeoplePage();
  else if (currentRoute === 'staff') el.innerHTML = renderStaffPage();
  else if (currentRoute === 'materials') el.innerHTML = renderMaterialsPage();
  else if (currentRoute === 'orders') el.innerHTML = renderOrdersPage();
  else if (currentRoute === 'database') el.innerHTML = renderDatabasePage();
}

// ============================================================================
// BUSCA GLOBAL
// ============================================================================
function handleGlobalSearch(q) {
  const box = document.getElementById('global-search-results');
  const term = (q || '').trim().toLowerCase();
  if (term.length < 2) { box.classList.add('hidden'); return; }
  const dig = onlyDigits(term) || '___';
  const hits = [];
  db.tb_pessoa_fisica.forEach(p => { if (p.nome.toLowerCase().includes(term) || p.cpf.includes(dig) || String(p.id) === term) hits.push({ tag: 'PF/Terc', title: p.nome, sub: fmtCPF(p.cpf), fn: `openPersonDetail(${p.Usuario_idUsuario})` }); });
  db.tb_pessoa_juridica.forEach(p => { if (p.nome.toLowerCase().includes(term) || p.cnpj.includes(dig) || String(p.id) === term) hits.push({ tag: 'PJ', title: p.nome, sub: fmtCNPJ(p.cnpj), fn: `openPersonDetail(${p.Usuario_idUsuario})` }); });
  db.Funcionario.forEach(f => { if (f.nomeCompleto.toLowerCase().includes(term) || f.cpf.includes(dig) || String(f.idFuncionario) === term) hits.push({ tag: 'Func.', title: f.nomeCompleto, sub: getCargoName(f.Cargo_idCargo), fn: `openFuncionarioDetail(${f.idFuncionario})` }); });
  db.material.forEach(m => { if (m.tipo.toLowerCase().includes(term) || String(m.id_material) === term) hits.push({ tag: 'Material', title: `#${m.id_material} ${m.tipo}`, sub: fmtKg(m.peso_kg), fn: `navigate('materials')` }); });
  db.ordem_servico.forEach(o => { if (String(o.id_os) === term || OS_TYPES[o.tipo].label.toLowerCase().includes(term)) hits.push({ tag: `OS #${o.id_os}`, title: OS_TYPES[o.tipo].label, sub: getUserDisplayName(o.Usuario_idUsuario), fn: `openOSDetail(${o.id_os})` }); });

  box.innerHTML = hits.length ? hits.slice(0, 8).map(h => `
    <button class="search-hit" onclick="document.getElementById('global-search-results').classList.add('hidden'); ${h.fn}">
      <div style="min-width:0;"><div class="fw-semi truncate" style="font-size:12.5px;">${esc(h.title)}</div><div class="text-muted truncate" style="font-size:11.5px;">${esc(h.sub)}</div></div>
      <span class="badge">${esc(h.tag)}</span>
    </button>`).join('') : '<div class="text-muted" style="padding:10px; text-align:center; font-size:12px;">Nenhum resultado encontrado.</div>';
  box.classList.remove('hidden');
}
document.addEventListener('click', (e) => {
  if (!e.target.closest('.search-wrap')) document.getElementById('global-search-results')?.classList.add('hidden');
});

// ============================================================================
// PÁGINA: DASHBOARD
// ============================================================================
function renderDashboard() {
  const sup = isSuperior();
  const totalKg = db.material.reduce((s, m) => s + Number(m.peso_kg || 0), 0);
  const osAtivas = db.ordem_servico.filter(o => o.status === 'ABERTA' || o.status === 'EM_ANDAMENTO').length;
  const osConc = db.ordem_servico.filter(o => o.status === 'CONCLUIDA').length;
  const nPF = db.Usuario.filter(u => u.tipoUsuario === 'CLIENTE_PF').length;
  const nPJ = db.Usuario.filter(u => u.tipoUsuario === 'CLIENTE_PJ').length;
  const nTerc = db.Usuario.filter(u => u.tipoUsuario === 'TERCEIRO').length;
  const cacAtivas = db.ordem_servico.filter(o => o.tipo === 'LOCACAO_CACAMBA' && (o.status === 'ABERTA' || o.status === 'EM_ANDAMENTO')).reduce((s, o) => s + Number(o.qtd_cacambas || 1), 0);

  const stages = ['BRUTO_RECEBIDO', 'TRIADO', 'TRATADO', 'VENDIDO'].map(st => {
    const items = db.material.filter(m => m.status === st);
    const kg = items.reduce((s, m) => s + Number(m.peso_kg || 0), 0);
    return { ...MATERIAL_STATUS[st], count: items.length, kg, pct: totalKg ? Math.round((kg / totalKg) * 100) : 0 };
  });
  const recentOS = [...db.ordem_servico].sort((a, b) => b.id_os - a.id_os).slice(0, 5);

  return `
    ${renderPermissionBanner()}
    <div class="card card-pad fade-in" style="display:flex; align-items:center; justify-content:space-between; gap:14px; flex-wrap:wrap;">
      <div>
        <h3 style="margin:0; font-size:20px; font-weight:800; letter-spacing:-0.025em;">Olá, ${esc(currentUser.name.split(' ')[0])}! O que vamos fazer hoje?</h3>
        <p class="text-muted" style="margin:4px 0 0; font-size:13px;">
          ${sup ? 'Você está com acesso total (Cargo Superior). Use os atalhos ao lado ou clique em ? Ajuda.' : 'Modo Operacional: confirme coletas, triagens e defina seus horários de início e fim.'}
        </p>
      </div>
      <div style="display:flex; gap:8px; flex-wrap:wrap;">
        ${sup ? `
          <button class="btn btn-primary" onclick="openOSModal('COLETA_CLIENTE')">+ Nova Coleta / OS</button>
          <button class="btn" onclick="openPersonModal('PF')">+ Cliente / Terceiro</button>
          <button class="btn" onclick="openMaterialModal()">+ Registrar Material</button>
        ` : `
          <button class="btn btn-primary" onclick="navigate('orders')">Ver Coletas & Rota GPS</button>
          <button class="btn" onclick="navigate('materials')">Confirmar Triagem</button>
          <button class="btn" onclick="subTab.staff='HORARIOS'; navigate('staff');">Definir Horários (Início/Fim)</button>
        `}
        <button class="btn btn-soft" onclick="openTutorialPicker()">Tutorial Guiado</button>
      </div>
    </div>

    <div class="grid-4 fade-in">
      <div class="card kpi-card" onclick="navigate('materials')">
        <div class="kpi-label">Materiais Recicláveis</div>
        <div class="kpi-value tabular">${fmtKg(totalKg)}</div>
        <div class="kpi-sub">${db.material.length} lotes registrados</div>
      </div>
      <div class="card kpi-card" onclick="navigate('orders')">
        <div class="kpi-label">Ordens de Serviço</div>
        <div class="kpi-value tabular">${osAtivas} <span style="font-size:13px; font-weight:500; color:var(--ink-muted);">ativas</span></div>
        <div class="kpi-sub text-success fw-semi">${osConc} concluída(s)</div>
      </div>
      <div class="card kpi-card" onclick="navigate('people')">
        <div class="kpi-label">Clientes & Terceiros</div>
        <div class="kpi-value tabular">${nPF + nPJ + nTerc}</div>
        <div class="kpi-sub">${nPF} PF • ${nPJ} PJ • ${nTerc} Terceiro(s)</div>
      </div>
      <div class="card kpi-card" onclick="navigate('staff')">
        <div class="kpi-label">Equipe & Caçambas PJ</div>
        <div class="kpi-value tabular">${db.Funcionario.length} <span style="font-size:13px; font-weight:500; color:var(--ink-muted);">func.</span></div>
        <div class="kpi-sub">${db.Cargo.length} cargos • ${cacAtivas} caçamba(s) ativas</div>
      </div>
    </div>

    <div class="grid-12 fade-in">
      <div class="card card-pad span-5" style="display:flex; flex-direction:column; gap:14px;">
        <div class="toolbar">
          <div>
            <div class="fw-bold">Ciclo dos Materiais</div>
            <div class="text-muted" style="font-size:12px;">Distribuição por estágio (ENUM)</div>
          </div>
          <button class="btn btn-sm" onclick="navigate('materials')">Gerenciar →</button>
        </div>
        ${stages.map(s => `
          <div>
            <div class="toolbar" style="font-size:12px; margin-bottom:4px;">
              <span class="fw-semi">${s.label} <span class="text-muted">(${s.count})</span></span>
              <span class="tabular fw-bold">${fmtKg(s.kg)} (${s.pct}%)</span>
            </div>
            <div class="progress-track"><div class="progress-fill" style="width:${s.pct}%; background:${s.color};"></div></div>
          </div>
        `).join('')}
        <div class="toolbar" style="padding-top:10px; border-top:1px solid var(--border); font-size:12px;">
          <span class="text-muted">12 tabelas normalizadas ativas</span>
          <button class="btn btn-soft btn-sm" onclick="navigate('database')">Ver Tabelas SQL →</button>
        </div>
      </div>

      <div class="card card-pad span-7" style="display:flex; flex-direction:column; gap:12px;">
        <div class="toolbar">
          <div>
            <div class="fw-bold">Ordens de Serviço Recentes</div>
            <div class="text-muted" style="font-size:12px;">Clique em Abrir para ver detalhes, rota GPS ou confirmar conclusão</div>
          </div>
          <button class="btn btn-sm" onclick="navigate('orders')">Ver todas →</button>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>OS</th><th>Serviço</th><th>Solicitante</th><th>Status</th><th style="text-align:right;">Ação</th></tr></thead>
            <tbody>
              ${recentOS.map(o => `
                <tr>
                  <td class="fw-bold tabular">#${o.id_os}</td>
                  <td class="fw-semi">${esc(OS_TYPES[o.tipo].short)}</td>
                  <td class="text-muted">${esc(getUserDisplayName(o.Usuario_idUsuario))}</td>
                  <td>${badge(OS_STATUS[o.status].label, OS_STATUS[o.status].color)}</td>
                  <td style="text-align:right;"><button class="btn btn-sm" onclick="openOSDetail(${o.id_os})">Abrir</button></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

// ============================================================================
// PÁGINA: CLIENTES PF, PJ E TERCEIROS (RF23-RF30 + .MWB)
// ============================================================================
function renderPeoplePage() {
  const sup = isSuperior();
  const tab = subTab.people || 'PF';
  const q = (filters.peopleSearch || '').toLowerCase().trim();
  const qDig = onlyDigits(q);

  const pfs = db.tb_pessoa_fisica.filter(p => db.Usuario.find(u => u.idUsuario === p.Usuario_idUsuario)?.tipoUsuario === 'CLIENTE_PF');
  const pjs = db.tb_pessoa_juridica.filter(p => db.Usuario.find(u => u.idUsuario === p.Usuario_idUsuario)?.tipoUsuario === 'CLIENTE_PJ');
  const terceiros = db.Usuario.filter(u => u.tipoUsuario === 'TERCEIRO').map(u => {
    const pf = db.tb_pessoa_fisica.find(p => p.Usuario_idUsuario === u.idUsuario);
    const pj = db.tb_pessoa_juridica.find(p => p.Usuario_idUsuario === u.idUsuario);
    return { id: u.idUsuario, Usuario_idUsuario: u.idUsuario, nome: (pf || pj)?.nome || `Terceiro #${u.idUsuario}`, doc: pf ? fmtCPF(pf.cpf) : (pj ? fmtCNPJ(pj.cnpj) : '—'), email: (pf || pj)?.email || '', subtipo: pf ? 'PF' : 'PJ' };
  });

  let rows = '';
  if (tab === 'PF') {
    const list = pfs.filter(p => !q || String(p.id) === q || p.nome.toLowerCase().includes(q) || p.email.toLowerCase().includes(q) || (qDig && p.cpf.includes(qDig)));
    rows = list.length ? list.map(p => `
      <tr>
        <td class="fw-bold tabular">#${p.id}</td>
        <td><div class="fw-semi">${esc(p.nome)}</div><div class="text-muted" style="font-size:11.5px;">${esc(p.email)} • Nasc: ${fmtDateBR(p.data_nascimento)}</div></td>
        <td class="tabular">${fmtCPF(p.cpf)}</td>
        <td class="text-muted">${getPhonesByUser(p.Usuario_idUsuario)[0] ? fmtPhone(getPhonesByUser(p.Usuario_idUsuario)[0].numeroTelefone) : '—'}</td>
        <td class="text-muted">${getAddressesByUser(p.Usuario_idUsuario)[0] ? esc(getAddressesByUser(p.Usuario_idUsuario)[0].bairro + ', ' + getAddressesByUser(p.Usuario_idUsuario)[0].cidade) : '—'}</td>
        <td style="text-align:right; white-space:nowrap;">
          <button class="btn btn-sm" onclick="openPersonDetail(${p.Usuario_idUsuario})">Detalhes</button>
          ${sup ? `<button class="btn btn-sm" onclick="openPersonModal('PF', ${p.Usuario_idUsuario})">Editar</button> <button class="btn btn-sm text-danger" onclick="deletePerson(${p.Usuario_idUsuario}, '${esc(p.nome)}')">Excluir</button>` : ''}
        </td>
      </tr>`).join('') : '<tr><td colspan="6" style="text-align:center;" class="text-muted">Nenhum cliente PF encontrado.</td></tr>';
  } else if (tab === 'PJ') {
    const list = pjs.filter(p => !q || String(p.id) === q || p.nome.toLowerCase().includes(q) || p.email.toLowerCase().includes(q) || (qDig && p.cnpj.includes(qDig)));
    rows = list.length ? list.map(p => `
      <tr>
        <td class="fw-bold tabular">#${p.id}</td>
        <td><div class="fw-semi">${esc(p.nome)}</div><div class="text-muted" style="font-size:11.5px;">${esc(p.email)} • <span class="text-success fw-semi">Apto para Caçamba</span></div></td>
        <td class="tabular">${fmtCNPJ(p.cnpj)}</td>
        <td class="text-muted">${getPhonesByUser(p.Usuario_idUsuario)[0] ? fmtPhone(getPhonesByUser(p.Usuario_idUsuario)[0].numeroTelefone) : '—'}</td>
        <td class="text-muted">${getAddressesByUser(p.Usuario_idUsuario)[0] ? esc(getAddressesByUser(p.Usuario_idUsuario)[0].bairro + ', ' + getAddressesByUser(p.Usuario_idUsuario)[0].cidade) : '—'}</td>
        <td style="text-align:right; white-space:nowrap;">
          <button class="btn btn-sm" onclick="openPersonDetail(${p.Usuario_idUsuario})">Detalhes</button>
          ${sup ? `<button class="btn btn-sm" onclick="openPersonModal('PJ', ${p.Usuario_idUsuario})">Editar</button> <button class="btn btn-sm text-danger" onclick="deletePerson(${p.Usuario_idUsuario}, '${esc(p.nome)}')">Excluir</button>` : ''}
        </td>
      </tr>`).join('') : '<tr><td colspan="6" style="text-align:center;" class="text-muted">Nenhum cliente PJ encontrado.</td></tr>';
  } else {
    const list = terceiros.filter(t => !q || String(t.id) === q || t.nome.toLowerCase().includes(q) || t.doc.includes(q));
    rows = list.length ? list.map(t => `
      <tr>
        <td class="fw-bold tabular">U#${t.Usuario_idUsuario}</td>
        <td><div class="fw-semi">${esc(t.nome)}</div><div class="text-muted" style="font-size:11.5px;">${esc(t.email)} • Terceiro (${t.subtipo})</div></td>
        <td class="tabular">${esc(t.doc)}</td>
        <td class="text-muted">${getPhonesByUser(t.Usuario_idUsuario)[0] ? fmtPhone(getPhonesByUser(t.Usuario_idUsuario)[0].numeroTelefone) : '—'}</td>
        <td class="text-muted">${getAddressesByUser(t.Usuario_idUsuario)[0] ? esc(getAddressesByUser(t.Usuario_idUsuario)[0].bairro + ', ' + getAddressesByUser(t.Usuario_idUsuario)[0].cidade) : '—'}</td>
        <td style="text-align:right; white-space:nowrap;">
          <button class="btn btn-sm" onclick="openPersonDetail(${t.Usuario_idUsuario})">Detalhes</button>
          ${sup ? `<button class="btn btn-sm" onclick="openPersonModal('TERCEIRO', ${t.Usuario_idUsuario})">Editar</button> <button class="btn btn-sm text-danger" onclick="deletePerson(${t.Usuario_idUsuario}, '${esc(t.nome)}')">Excluir</button>` : ''}
        </td>
      </tr>`).join('') : '<tr><td colspan="6" style="text-align:center;" class="text-muted">Nenhum terceiro encontrado.</td></tr>';
  }

  const hlNew = sup && tutState.active && tutState.phase === 1 && tutState.step === 3;
  return `
    ${renderPermissionBanner()}
    <div class="tip-bar fade-in">
      <strong>Dica:</strong> Clientes <strong>PF</strong> solicitam Coletas (RF23–RF26); Empresas <strong>PJ</strong> solicitam Coletas e <strong>Locação de Caçambas (RF27–RF30, RF36)</strong>; <strong>Terceiros</strong> entregam lotes em OS de Recebimento de Terceiro.
    </div>
    <div class="toolbar fade-in">
      <div class="tabs">
        <button class="tab-btn ${tab === 'PF' ? 'active' : ''}" onclick="subTab.people='PF'; renderCurrentPage();">Clientes PF (${pfs.length})</button>
        <button class="tab-btn ${tab === 'PJ' ? 'active' : ''}" onclick="subTab.people='PJ'; renderCurrentPage();">Clientes PJ (${pjs.length})</button>
        <button class="tab-btn ${tab === 'TERCEIRO' ? 'active' : ''}" onclick="subTab.people='TERCEIRO'; renderCurrentPage();">Terceiros / Coletores (${terceiros.length})</button>
      </div>
      ${sup ? `<button class="btn btn-primary ${hlNew ? 'tutorial-pulse' : ''}" onclick="openPersonModal('${tab}')">+ Novo ${tab === 'PF' ? 'Cliente PF' : tab === 'PJ' ? 'Cliente PJ' : 'Terceiro Parceiro'}</button>` : '<span class="badge">Somente visualização</span>'}
    </div>
    <div class="card fade-in" style="overflow:hidden;">
      <div class="toolbar" style="padding:14px 16px; border-bottom:1px solid var(--border);">
        <input class="input" style="max-width:340px;" type="search" value="${esc(filters.peopleSearch)}" oninput="filters.peopleSearch=this.value; renderCurrentPage();" placeholder="Pesquisar por ID, nome, CPF/CNPJ ou e-mail..." />
        <span class="text-muted" style="font-size:12px;">Clique em <strong>Detalhes</strong> para visualizar ${sup ? 'ou gerenciar ' : ''}endereços e telefones</span>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>ID</th><th>Nome / E-mail</th><th>Documento</th><th>Telefone</th><th>Endereço</th><th style="text-align:right;">Ações</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    </div>
  `;
}

function openPersonModal(kind, editUserId = null) {
  if (!requireSuperior(editUserId ? 'editar cadastros de clientes/terceiros' : 'cadastrar clientes/terceiros')) return;
  const isEdit = !!editUserId;
  let existing = { nome: '', email: '', doc: '', data_nascimento: '1990-01-01', subtipo: kind === 'PJ' ? 'PJ' : 'PF' };
  let addr = { logradouro: '', numero: '', complemento: '', bairro: '', cidade: 'Garanhuns', estado: 'PE', cep: '' };
  let phone = '';
  if (isEdit) {
    const pf = db.tb_pessoa_fisica.find(p => p.Usuario_idUsuario === editUserId);
    const pj = db.tb_pessoa_juridica.find(p => p.Usuario_idUsuario === editUserId);
    if (pf) existing = { nome: pf.nome, email: pf.email, doc: pf.cpf, data_nascimento: pf.data_nascimento, subtipo: 'PF' };
    else if (pj) existing = { nome: pj.nome, email: pj.email, doc: pj.cnpj, data_nascimento: '', subtipo: 'PJ' };
    if (getAddressesByUser(editUserId)[0]) addr = { ...getAddressesByUser(editUserId)[0] };
    if (getPhonesByUser(editUserId)[0]) phone = getPhonesByUser(editUserId)[0].numeroTelefone;
  }
  const isPJ = kind === 'PJ' || (kind === 'TERCEIRO' && existing.subtipo === 'PJ');

  openModal(isEdit ? 'Editar Cadastro (RF25/RF29)' : `Cadastrar ${kind === 'PF' ? 'Cliente PF (RF23)' : kind === 'PJ' ? 'Cliente PJ (RF27)' : 'Terceiro Parceiro'}`, 'Campos com * são obrigatórios.', `
    <form id="person-form" style="display:flex; flex-direction:column; gap:12px;">
      ${kind === 'TERCEIRO' && !isEdit ? `
        <div><label class="field-label">Tipo de Terceiro *</label>
          <select id="pf-subtipo" class="select" onchange="toggleTerceiroDocFields(this.value)">
            <option value="PF">Pessoa Física (Coletor Autônomo - CPF)</option>
            <option value="PJ">Pessoa Jurídica (Cooperativa / Empresa - CNPJ)</option>
          </select>
        </div>` : ''}
      <div class="form-grid">
        <div class="col-span-2"><label id="lbl-p-nome" class="field-label">${isPJ ? 'Razão Social *' : 'Nome Completo *'}</label><input id="p-nome" class="input" required value="${esc(existing.nome)}" /></div>
        <div><label id="lbl-p-doc" class="field-label">${isPJ ? 'CNPJ (14 dígitos) *' : 'CPF (11 dígitos) *'}</label><input id="p-doc" class="input" required value="${esc(existing.doc)}" /></div>
        <div id="wrap-p-nasc" class="${isPJ ? 'hidden' : ''}"><label class="field-label">Data de Nascimento *</label><input id="p-nasc" class="input" type="date" ${isPJ ? '' : 'required'} value="${esc(existing.data_nascimento || '1990-01-01')}" /></div>
        <div><label class="field-label">E-mail *</label><input id="p-email" class="input" type="email" required value="${esc(existing.email)}" /></div>
        <div><label class="field-label">Telefone com DDD *</label><input id="p-phone" class="input" required value="${esc(phone)}" placeholder="(87) 99999-0000" /></div>
      </div>
      <div style="border-top:1px solid var(--border); padding-top:10px;">
        <div class="fw-bold" style="font-size:12.5px; margin-bottom:8px;">Endereço Principal</div>
        <div class="form-grid-6">
          <div class="col-span-4"><input id="p-log" class="input" required value="${esc(addr.logradouro)}" placeholder="Logradouro *" /></div>
          <div class="col-span-2"><input id="p-num" class="input" required value="${esc(addr.numero)}" placeholder="Nº *" /></div>
          <div class="col-span-3"><input id="p-bai" class="input" required value="${esc(addr.bairro)}" placeholder="Bairro *" /></div>
          <div class="col-span-3"><input id="p-cmp" class="input" value="${esc(addr.complemento)}" placeholder="Complemento" /></div>
          <div class="col-span-3"><input id="p-cid" class="input" required value="${esc(addr.cidade)}" placeholder="Cidade *" /></div>
          <div><input id="p-uf" class="input" required maxlength="2" value="${esc(addr.estado)}" placeholder="UF" /></div>
          <div class="col-span-2"><input id="p-cep" class="input" required value="${esc(addr.cep)}" placeholder="CEP *" /></div>
        </div>
      </div>
      <div class="modal-foot">
        <button type="button" class="btn" onclick="closeModal()">Cancelar</button>
        <button type="submit" class="btn btn-primary">Salvar Cadastro</button>
      </div>
    </form>
  `);

  document.getElementById('person-form').onsubmit = (e) => {
    e.preventDefault();
    const sub = (kind === 'TERCEIRO' && !isEdit) ? document.getElementById('pf-subtipo').value : (isPJ ? 'PJ' : 'PF');
    const nome = document.getElementById('p-nome').value.trim();
    const doc = onlyDigits(document.getElementById('p-doc').value);
    const email = document.getElementById('p-email').value.trim();
    const nasc = document.getElementById('p-nasc').value;
    const tel = onlyDigits(document.getElementById('p-phone').value);
    const cep = onlyDigits(document.getElementById('p-cep').value);

    if (sub === 'PF' && doc.length !== 11) return showToast('CPF deve ter 11 dígitos.', 'error');
    if (sub === 'PJ' && doc.length !== 14) return showToast('CNPJ deve ter 14 dígitos.', 'error');
    if (tel.length < 10 || tel.length > 11) return showToast('Telefone deve ter 10 ou 11 dígitos.', 'error');
    if (cep.length !== 8) return showToast('CEP deve ter 8 dígitos.', 'error');

    if (isEdit) {
      if (sub === 'PF') { const pf = db.tb_pessoa_fisica.find(p => p.Usuario_idUsuario === editUserId); if (pf) Object.assign(pf, { nome, cpf: doc, email, data_nascimento: nasc }); }
      else { const pj = db.tb_pessoa_juridica.find(p => p.Usuario_idUsuario === editUserId); if (pj) Object.assign(pj, { nome, cnpj: doc, email }); }
      const a = getAddressesByUser(editUserId)[0];
      if (a) Object.assign(a, { logradouro: document.getElementById('p-log').value.trim(), numero: document.getElementById('p-num').value.trim(), complemento: document.getElementById('p-cmp').value.trim(), bairro: document.getElementById('p-bai').value.trim(), cidade: document.getElementById('p-cid').value.trim(), estado: document.getElementById('p-uf').value.trim().toUpperCase(), cep });
      const t = getPhonesByUser(editUserId)[0];
      if (t) t.numeroTelefone = tel;
      saveDB(); closeModal(); renderCurrentPage(); showToast('Cadastro atualizado!');
    } else {
      if (sub === 'PF' && db.tb_pessoa_fisica.some(x => x.cpf === doc)) return showToast('CPF já cadastrado.', 'error');
      if (sub === 'PJ' && db.tb_pessoa_juridica.some(x => x.cnpj === doc)) return showToast('CNPJ já cadastrado.', 'error');
      const uid = db.nextIds.Usuario++;
      db.Usuario.push({ idUsuario: uid, tipoUsuario: kind === 'TERCEIRO' ? 'TERCEIRO' : (sub === 'PJ' ? 'CLIENTE_PJ' : 'CLIENTE_PF'), login: null });
      if (sub === 'PF') db.tb_pessoa_fisica.push({ id: db.nextIds.tb_pessoa_fisica++, nome, data_nascimento: nasc, email, cpf: doc, Usuario_idUsuario: uid });
      else db.tb_pessoa_juridica.push({ id: db.nextIds.tb_pessoa_juridica++, nome, email, cnpj: doc, Usuario_idUsuario: uid });
      db.Endereco.push({ idEndereco: db.nextIds.Endereco++, logradouro: document.getElementById('p-log').value.trim(), numero: document.getElementById('p-num').value.trim(), complemento: document.getElementById('p-cmp').value.trim(), bairro: document.getElementById('p-bai').value.trim(), cidade: document.getElementById('p-cid').value.trim(), estado: document.getElementById('p-uf').value.trim().toUpperCase(), cep, Usuario_idUsuario: uid });
      db.Telefone.push({ idTelefone: db.nextIds.Telefone++, numeroTelefone: tel, Usuario_idUsuario: uid });
      saveDB(); closeModal(); subTab.people = kind; renderCurrentPage();
      showToast(`${nome} cadastrado com sucesso!`);
      notifyRegistrationCompleted(kind === 'TERCEIRO' ? 'Terceiro' : `Cliente ${sub}`);
    }
  };
}
function toggleTerceiroDocFields(val) {
  const isPJ = val === 'PJ';
  document.getElementById('lbl-p-nome').textContent = isPJ ? 'Razão Social / Cooperativa *' : 'Nome Completo *';
  document.getElementById('lbl-p-doc').textContent = isPJ ? 'CNPJ (14 dígitos) *' : 'CPF (11 dígitos) *';
  document.getElementById('wrap-p-nasc').classList.toggle('hidden', isPJ);
  document.getElementById('p-nasc').required = !isPJ;
}
function deletePerson(uid, nome) {
  if (!requireSuperior('excluir clientes ou terceiros')) return;
  confirmAction('Excluir Cadastro (RF26/RF30)', `Remover "${nome}" e todos os endereços e telefones vinculados?`, 'Excluir', () => {
    db.tb_pessoa_fisica = db.tb_pessoa_fisica.filter(x => x.Usuario_idUsuario !== uid);
    db.tb_pessoa_juridica = db.tb_pessoa_juridica.filter(x => x.Usuario_idUsuario !== uid);
    db.Endereco = db.Endereco.filter(x => x.Usuario_idUsuario !== uid);
    db.Telefone = db.Telefone.filter(x => x.Usuario_idUsuario !== uid);
    db.Usuario = db.Usuario.filter(x => x.idUsuario !== uid);
    saveDB(); renderCurrentPage(); showToast('Cadastro removido.');
  });
}
function openPersonDetail(uid) {
  const sup = isSuperior();
  const u = db.Usuario.find(x => x.idUsuario === uid);
  const pf = db.tb_pessoa_fisica.find(p => p.Usuario_idUsuario === uid);
  const pj = db.tb_pessoa_juridica.find(p => p.Usuario_idUsuario === uid);
  openModal((pf || pj)?.nome || `Usuário #${uid}`, `Usuario_idUsuario = ${uid} • Tipo: ${u?.tipoUsuario}`, `
    <div class="grid-2" style="padding:12px; background:var(--surface-alt); border:1px solid var(--border); border-radius:10px; font-size:12.5px;">
      <div><span class="text-muted">Documento:</span><br/><strong>${pf ? fmtCPF(pf.cpf) : (pj ? fmtCNPJ(pj.cnpj) : '—')}</strong></div>
      <div><span class="text-muted">E-mail:</span><br/><strong>${esc((pf || pj)?.email || '—')}</strong></div>
    </div>
    ${renderContactsSection(uid, 'person', uid)}
    ${sup ? `<div class="modal-foot"><button class="btn btn-primary" onclick="closeModal(); openOSModal('${u?.tipoUsuario === 'TERCEIRO' ? 'RECEBIMENTO_TERCEIRO' : 'COLETA_CLIENTE'}', ${uid})">+ Abrir OS para este cadastro</button></div>` : ''}
  `);
}

// ============================================================================
// ENDEREÇOS E TELEFONES MÚLTIPLOS (RF15-RF22)
// ============================================================================
function refreshOwnerDetail(ownerType, ownerId) {
  if (ownerType === 'func') openFuncionarioDetail(ownerId);
  else openPersonDetail(ownerId);
}
function renderContactsSection(uid, ownerType, ownerId) {
  const sup = isSuperior();
  const addrs = getAddressesByUser(uid);
  const phones = getPhonesByUser(uid);
  return `
    <div style="display:flex; flex-direction:column; gap:10px; font-size:12.5px;">
      <div class="toolbar"><strong>Endereços (${addrs.length})</strong>${sup ? `<button class="btn btn-sm" onclick="openAddressModal(${uid}, null, '${ownerType}', ${ownerId})">+ Endereço</button>` : ''}</div>
      ${addrs.map(a => `
        <div class="toolbar" style="padding:10px; border:1px solid var(--border); border-radius:10px; background:var(--surface-alt);">
          <div><div class="fw-semi">${esc(a.logradouro)}, ${esc(a.numero)} ${a.complemento ? '— ' + esc(a.complemento) : ''}</div><div class="text-muted">${esc(a.bairro)} • ${esc(a.cidade)}/${esc(a.estado)} • CEP ${fmtCEP(a.cep)}</div></div>
          ${sup ? `<div style="display:flex; gap:6px;"><button class="btn btn-sm" onclick="openAddressModal(${uid}, ${a.idEndereco}, '${ownerType}', ${ownerId})">Editar</button><button class="btn btn-sm text-danger" onclick="deleteAddress(${a.idEndereco}, '${ownerType}', ${ownerId})">Excluir</button></div>` : ''}
        </div>`).join('') || '<div class="text-muted">Nenhum endereço cadastrado.</div>'}
      <div class="toolbar" style="margin-top:4px;"><strong>Telefones (${phones.length})</strong>${sup ? `<button class="btn btn-sm" onclick="openPhoneModal(${uid}, null, '${ownerType}', ${ownerId})">+ Telefone</button>` : ''}</div>
      <div style="display:flex; flex-wrap:wrap; gap:8px;">
        ${phones.map(t => `
          <span class="badge" style="padding:6px 10px;">
            <span class="tabular">${fmtPhone(t.numeroTelefone)}</span>
            ${sup ? `<button class="btn-ghost" style="border:none; cursor:pointer; color:var(--primary); font-weight:600;" onclick="openPhoneModal(${uid}, ${t.idTelefone}, '${ownerType}', ${ownerId})">editar</button><button class="btn-ghost" style="border:none; cursor:pointer; color:var(--danger);" onclick="deletePhone(${t.idTelefone}, '${ownerType}', ${ownerId})">✕</button>` : ''}
          </span>`).join('') || '<span class="text-muted">Nenhum telefone.</span>'}
      </div>
    </div>
  `;
}
function openAddressModal(uid, idEnd, ownerType, ownerId) {
  if (!requireSuperior('gerenciar endereços')) return;
  const a = idEnd ? db.Endereco.find(x => x.idEndereco === idEnd) : { logradouro: '', numero: '', complemento: '', bairro: '', cidade: 'Garanhuns', estado: 'PE', cep: '' };
  openModal(idEnd ? 'Editar Endereço (RF17)' : 'Novo Endereço (RF15)', `Usuario #${uid}`, `
    <form id="addr-form" style="display:flex; flex-direction:column; gap:12px;">
      <div class="form-grid-6">
        <div class="col-span-4"><label class="field-label">Logradouro *</label><input id="a-log" class="input" required value="${esc(a.logradouro)}" /></div>
        <div class="col-span-2"><label class="field-label">Número *</label><input id="a-num" class="input" required value="${esc(a.numero)}" /></div>
        <div class="col-span-3"><label class="field-label">Bairro *</label><input id="a-bai" class="input" required value="${esc(a.bairro)}" /></div>
        <div class="col-span-3"><label class="field-label">Complemento</label><input id="a-cmp" class="input" value="${esc(a.complemento)}" /></div>
        <div class="col-span-3"><label class="field-label">Cidade *</label><input id="a-cid" class="input" required value="${esc(a.cidade)}" /></div>
        <div><label class="field-label">UF *</label><input id="a-uf" class="input" required maxlength="2" value="${esc(a.estado)}" /></div>
        <div class="col-span-2"><label class="field-label">CEP *</label><input id="a-cep" class="input" required value="${esc(a.cep)}" /></div>
      </div>
      <div class="modal-foot">
        <button type="button" class="btn" onclick="refreshOwnerDetail('${ownerType}', ${ownerId})">Voltar</button>
        <button type="submit" class="btn btn-primary">Salvar</button>
      </div>
    </form>
  `);
  document.getElementById('addr-form').onsubmit = (e) => {
    e.preventDefault();
    const cep = onlyDigits(document.getElementById('a-cep').value);
    if (cep.length !== 8) return showToast('CEP inválido.', 'error');
    const data = { logradouro: document.getElementById('a-log').value.trim(), numero: document.getElementById('a-num').value.trim(), complemento: document.getElementById('a-cmp').value.trim(), bairro: document.getElementById('a-bai').value.trim(), cidade: document.getElementById('a-cid').value.trim(), estado: document.getElementById('a-uf').value.trim().toUpperCase(), cep, Usuario_idUsuario: uid };
    if (idEnd) Object.assign(a, data); else db.Endereco.push({ idEndereco: db.nextIds.Endereco++, ...data });
    saveDB(); renderCurrentPage(); showToast('Endereço salvo!'); refreshOwnerDetail(ownerType, ownerId);
  };
}
function deleteAddress(idEnd, ownerType, ownerId) {
  if (!requireSuperior('excluir endereços')) return;
  confirmAction('Excluir Endereço (RF18)', 'Remover este endereço?', 'Excluir', () => {
    db.Endereco = db.Endereco.filter(x => x.idEndereco !== idEnd); saveDB(); renderCurrentPage(); showToast('Endereço excluído.'); refreshOwnerDetail(ownerType, ownerId);
  });
}
function openPhoneModal(uid, idTel, ownerType, ownerId) {
  if (!requireSuperior('gerenciar telefones')) return;
  const t = idTel ? db.Telefone.find(x => x.idTelefone === idTel) : { numeroTelefone: '' };
  openModal(idTel ? 'Editar Telefone (RF21)' : 'Novo Telefone (RF19)', `Usuario #${uid}`, `
    <form id="tel-form" style="display:flex; flex-direction:column; gap:12px;">
      <div><label class="field-label">Número com DDD *</label><input id="t-num" class="input" required value="${esc(t.numeroTelefone)}" placeholder="(87) 99999-0000" /></div>
      <div class="modal-foot">
        <button type="button" class="btn" onclick="refreshOwnerDetail('${ownerType}', ${ownerId})">Voltar</button>
        <button type="submit" class="btn btn-primary">Salvar</button>
      </div>
    </form>
  `);
  document.getElementById('tel-form').onsubmit = (e) => {
    e.preventDefault();
    const num = onlyDigits(document.getElementById('t-num').value);
    if (num.length < 10 || num.length > 11) return showToast('Informe 10 ou 11 dígitos.', 'error');
    if (idTel) t.numeroTelefone = num; else db.Telefone.push({ idTelefone: db.nextIds.Telefone++, numeroTelefone: num, Usuario_idUsuario: uid });
    saveDB(); renderCurrentPage(); showToast('Telefone salvo!'); refreshOwnerDetail(ownerType, ownerId);
  };
}
function deletePhone(idTel, ownerType, ownerId) {
  if (!requireSuperior('excluir telefones')) return;
  confirmAction('Excluir Telefone (RF22)', 'Remover este telefone?', 'Excluir', () => {
    db.Telefone = db.Telefone.filter(x => x.idTelefone !== idTel); saveDB(); renderCurrentPage(); showToast('Telefone removido.'); refreshOwnerDetail(ownerType, ownerId);
  });
}

// ============================================================================
// PÁGINA: FUNCIONÁRIOS, CARGOS, PERMISSÕES E HORÁRIOS (RF07-RF22 + .MWB)
// ============================================================================
function renderStaffPage() {
  const sup = isSuperior();
  const tab = subTab.staff || 'FUNCIONARIOS';
  const q = (filters.staffSearch || '').toLowerCase().trim();
  const qDig = onlyDigits(q);
  const hlCargo = sup && tutState.active && tutState.phase === 1 && tutState.step === 1;
  const hlFunc = sup && tutState.active && tutState.phase === 1 && tutState.step === 2;

  let body = '';
  if (tab === 'FUNCIONARIOS') {
    const list = db.Funcionario.filter(f => !q || String(f.idFuncionario) === q || f.nomeCompleto.toLowerCase().includes(q) || (f.matricula || '').toLowerCase().includes(q) || (qDig && f.cpf.includes(qDig)) || getCargoName(f.Cargo_idCargo).toLowerCase().includes(q));
    body = `
      <div class="card" style="overflow:hidden;">
        <div class="toolbar" style="padding:14px 16px; border-bottom:1px solid var(--border);">
          <input class="input" style="max-width:340px;" type="search" value="${esc(filters.staffSearch)}" oninput="filters.staffSearch=this.value; renderCurrentPage();" placeholder="Buscar por ID, nome, matrícula, CPF ou cargo..." />
          ${sup ? `<button class="btn btn-primary ${hlFunc ? 'tutorial-pulse' : ''}" onclick="openFuncionarioModal()">+ Novo Funcionário</button>` : '<span class="badge">Somente visualização</span>'}
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>ID / Matrícula</th><th>Funcionário</th><th>Cargo / Salário</th><th>Permissão</th><th>CPF</th><th style="text-align:right;">Ações</th></tr></thead>
            <tbody>
              ${list.map(f => {
                const c = db.Cargo.find(x => x.idCargo === f.Cargo_idCargo);
                const eff = getFuncionarioEffectivePermission(f);
                const isCustom = f.nivelPermissao && f.nivelPermissao !== 'HERDAR_CARGO';
                return `
                  <tr>
                    <td><div class="fw-bold tabular">#${f.idFuncionario}</div><div class="text-muted tabular" style="font-size:11.5px;">${esc(f.matricula)}</div></td>
                    <td><div class="fw-semi">${esc(f.nomeCompleto)}</div><div class="text-muted" style="font-size:11.5px;">${esc(f.email || '')} • ${getPhonesByUser(f.Usuario_idUsuario).length} tel. / ${getAddressesByUser(f.Usuario_idUsuario).length} end.</div></td>
                    <td><div class="fw-semi">${esc(c?.nomeCargo || '—')}</div><div class="text-muted tabular" style="font-size:11.5px;">${c ? fmtMoney(c.valorSalario) : ''}</div></td>
                    <td>
                      ${badge(PERMISSION_META[eff].short, PERMISSION_META[eff].color)}
                      <div class="text-muted" style="font-size:11px; margin-top:2px;">${isCustom ? 'Personalizada' : 'Do cargo'}</div>
                    </td>
                    <td class="tabular">${fmtCPF(f.cpf)}</td>
                    <td style="text-align:right; white-space:nowrap;">
                      <button class="btn btn-sm" onclick="openFuncionarioDetail(${f.idFuncionario})">Contatos</button>
                      ${sup ? `<button class="btn btn-sm" onclick="openFuncionarioModal(${f.idFuncionario})">Editar</button> <button class="btn btn-sm text-danger" onclick="deleteFuncionario(${f.idFuncionario})">Excluir</button>` : ''}
                    </td>
                  </tr>`;
              }).join('') || '<tr><td colspan="6" style="text-align:center;" class="text-muted">Nenhum funcionário encontrado.</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>`;
  } else if (tab === 'CARGOS') {
    const list = db.Cargo.filter(c => !q || String(c.idCargo) === q || c.nomeCargo.toLowerCase().includes(q) || c.descricao.toLowerCase().includes(q));
    body = `
      <div class="card card-pad">
        <div class="toolbar" style="margin-bottom:16px;">
          <input class="input" style="max-width:340px;" type="search" value="${esc(filters.staffSearch)}" oninput="filters.staffSearch=this.value; renderCurrentPage();" placeholder="Buscar cargo por ID, nome ou descrição (RF08)..." />
          ${sup ? `<button class="btn btn-primary ${hlCargo ? 'tutorial-pulse' : ''}" onclick="openCargoModal()">+ Novo Cargo</button>` : '<span class="badge">Somente visualização</span>'}
        </div>
        <div class="grid-3">
          ${list.length ? list.map(c => {
            const p = getCargoPermission(c);
            return `
              <div style="padding:18px; border:1px solid var(--border); border-radius:16px; background:var(--surface-alt); display:flex; flex-direction:column; justify-content:space-between; gap:12px;">
                <div>
                  <div class="toolbar"><strong>${esc(c.nomeCargo)}</strong><span class="badge tabular">#${c.idCargo}</span></div>
                  <div class="text-primary fw-bold tabular" style="margin-top:4px; font-size:16px;">${fmtMoney(c.valorSalario)}</div>
                  <div style="margin-top:8px;">${badge(PERMISSION_META[p].label, PERMISSION_META[p].color)}</div>
                  <p class="text-muted" style="margin:8px 0 0; font-size:12px;">${esc(c.descricao)}</p>
                </div>
                <div class="toolbar" style="padding-top:10px; border-top:1px solid var(--border);">
                  <span class="text-muted" style="font-size:12px;">${db.Funcionario.filter(f => f.Cargo_idCargo === c.idCargo).length} funcionário(s)</span>
                  ${sup ? `<div style="display:flex; gap:6px;"><button class="btn btn-sm" onclick="openCargoModal(${c.idCargo})">Editar</button><button class="btn btn-sm text-danger" onclick="deleteCargo(${c.idCargo})">Excluir</button></div>` : ''}
                </div>
              </div>`;
          }).join('') : '<div class="text-muted">Nenhum cargo encontrado.</div>'}
        </div>
      </div>`;
  } else {
    body = `
      <div class="card" style="overflow:hidden;">
        <div class="toolbar" style="padding:14px 16px; border-bottom:1px solid var(--border);">
          <div><strong>Horários de Início e Fim / Ponto (.mwb)</strong><div class="text-muted" style="font-size:12px;">Todos os cargos podem definir ou editar seus horários de início e fim de expediente.</div></div>
          <button class="btn btn-primary" onclick="openPontoModal()">+ Definir Horário (Início/Fim)</button>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Data</th><th>Funcionário</th><th>Início (Entrada)</th><th>Saída Almoço</th><th>Volta Almoço</th><th>Fim (Saída)</th><th style="text-align:right;">Ações</th></tr></thead>
            <tbody>
              ${[...db.RegistrosDeHorarios].reverse().map(r => {
                const h = db.Horarios.find(x => x.idHorarios === r.idHorarios) || {};
                return `
                  <tr>
                    <td class="fw-semi tabular">${fmtDateBR(r.data)}</td>
                    <td>${esc(getFuncionarioName(r.Funcionario_idFuncionario))}</td>
                    <td class="tabular fw-semi">${esc(h.entrada || '—')}</td>
                    <td class="tabular">${esc(h.saidaAlmoco || '—')}</td>
                    <td class="tabular">${esc(h.voltaAlmoco || '—')}</td>
                    <td class="tabular fw-semi">${esc(h.saida || '—')}</td>
                    <td style="text-align:right; white-space:nowrap;">
                      <button class="btn btn-soft btn-sm" onclick="openPontoModal(${r.idRegistroHorario})">Editar Início/Fim</button>
                      ${sup ? `<button class="btn btn-sm text-danger" onclick="deletePonto(${r.idRegistroHorario})">Excluir</button>` : ''}
                    </td>
                  </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>`;
  }

  return `
    ${renderPermissionBanner()}
    <div class="tabs fade-in">
      <button class="tab-btn ${tab === 'FUNCIONARIOS' ? 'active' : ''}" onclick="subTab.staff='FUNCIONARIOS'; filters.staffSearch=''; renderCurrentPage();">Funcionários (${db.Funcionario.length})</button>
      <button class="tab-btn ${tab === 'CARGOS' ? 'active' : ''}" onclick="subTab.staff='CARGOS'; filters.staffSearch=''; renderCurrentPage();">Cargos & Permissões (${db.Cargo.length})</button>
      <button class="tab-btn ${tab === 'HORARIOS' ? 'active' : ''}" onclick="subTab.staff='HORARIOS'; renderCurrentPage();">Horários Início/Fim (${db.RegistrosDeHorarios.length})</button>
    </div>
    <div class="fade-in">${body}</div>
  `;
}

function openCargoModal(id = null) {
  if (!requireSuperior(id ? 'editar cargos e permissões' : 'cadastrar cargos')) return;
  const c = id ? db.Cargo.find(x => x.idCargo === id) : { nomeCargo: '', valorSalario: '', descricao: '', nivelPermissao: 'OPERACIONAL' };
  const perm = getCargoPermission(c);
  openModal(id ? 'Editar Cargo e Permissões (RF09)' : 'Cadastrar Cargo (RF07)', 'Defina o cargo, salário base e o nível de permissão no sistema.', `
    <form id="cargo-form" style="display:flex; flex-direction:column; gap:12px;">
      <div><label class="field-label">Nome do Cargo *</label><input id="c-nome" class="input" required value="${esc(c.nomeCargo)}" placeholder="Ex: Coordenador, Supervisor, Motorista..." /></div>
      <div class="form-grid">
        <div><label class="field-label">Salário Base (R$) *</label><input id="c-sal" class="input" type="number" step="0.01" required value="${esc(c.valorSalario)}" /></div>
        <div>
          <label class="field-label">Nível de Permissão *</label>
          <select id="c-perm" class="select" onchange="updateCargoPermHint(this.value)">
            <option value="SUPERIOR" ${perm === 'SUPERIOR' ? 'selected' : ''}>Cargo Superior (Coordenador / Supervisor) — Acesso Total</option>
            <option value="OPERACIONAL" ${perm === 'OPERACIONAL' ? 'selected' : ''}>Cargo Operacional (Demais cargos) — Ver e Confirmar</option>
          </select>
        </div>
      </div>
      <div id="c-perm-hint" class="tip-bar" style="font-size:12px;">${PERMISSION_META[perm].desc}</div>
      <div><label class="field-label">Descrição das Atribuições *</label><textarea id="c-desc" class="textarea" rows="3" required>${esc(c.descricao)}</textarea></div>
      <div class="modal-foot"><button type="button" class="btn" onclick="closeModal()">Cancelar</button><button type="submit" class="btn btn-primary">Salvar Cargo</button></div>
    </form>
  `);
  document.getElementById('cargo-form').onsubmit = (e) => {
    e.preventDefault();
    const data = {
      nomeCargo: document.getElementById('c-nome').value.trim(),
      valorSalario: parseFloat(document.getElementById('c-sal').value) || 0,
      descricao: document.getElementById('c-desc').value.trim(),
      nivelPermissao: document.getElementById('c-perm').value
    };
    if (id) { Object.assign(c, data); showToast('Cargo e permissões atualizados!'); }
    else { db.Cargo.push({ idCargo: db.nextIds.Cargo++, ...data }); showToast('Cargo cadastrado!'); notifyRegistrationCompleted('Cargo'); }
    saveDB(); closeModal(); renderCurrentPage();
  };
}
function updateCargoPermHint(val) {
  const el = document.getElementById('c-perm-hint');
  if (el && PERMISSION_META[val]) el.textContent = PERMISSION_META[val].desc;
}

function deleteCargo(id) {
  if (!requireSuperior('excluir cargos')) return;
  if (db.Funcionario.some(f => f.Cargo_idCargo === id)) return showToast('Cargo vinculado a funcionários (FK).', 'error');
  confirmAction('Excluir Cargo (RF10)', 'Deseja remover este cargo?', 'Excluir', () => {
    db.Cargo = db.Cargo.filter(c => c.idCargo !== id); saveDB(); renderCurrentPage(); showToast('Cargo excluído.');
  });
}

function openFuncionarioModal(idFunc = null) {
  if (!requireSuperior(idFunc ? 'editar funcionários e permissões' : 'cadastrar funcionários')) return;
  const isEdit = !!idFunc;
  const f = isEdit ? db.Funcionario.find(x => x.idFuncionario === idFunc) : { nomeCompleto: '', cpf: '', matricula: `REC-00${db.nextIds.Funcionario}`, email: '', nivelPermissao: 'HERDAR_CARGO', Cargo_idCargo: db.Cargo[0]?.idCargo };
  const addr = isEdit ? (getAddressesByUser(f.Usuario_idUsuario)[0] || {}) : { logradouro: '', numero: '', complemento: '', bairro: '', cidade: 'Garanhuns', estado: 'PE', cep: '' };
  const phone = isEdit ? (getPhonesByUser(f.Usuario_idUsuario)[0]?.numeroTelefone || '') : '';
  const fPerm = f.nivelPermissao || 'HERDAR_CARGO';

  openModal(isEdit ? 'Editar Funcionário e Permissões (RF13)' : 'Cadastrar Funcionário (RF11)', 'Vínculo com Cargo, Nível de Permissão, Endereço e Telefone.', `
    <form id="func-form" style="display:flex; flex-direction:column; gap:12px;">
      <div class="form-grid">
        <div class="col-span-2"><label class="field-label">Nome Completo *</label><input id="f-nome" class="input" required value="${esc(f.nomeCompleto)}" /></div>
        <div><label class="field-label">Cargo *</label><select id="f-cargo" class="select" onchange="updateFuncPermHint()">${db.Cargo.map(c => `<option value="${c.idCargo}" ${c.idCargo === f.Cargo_idCargo ? 'selected' : ''}>${esc(c.nomeCargo)} (${getCargoPermission(c) === 'SUPERIOR' ? 'Superior' : 'Operacional'})</option>`).join('')}</select></div>
        <div>
          <label class="field-label">Nível de Permissão *</label>
          <select id="f-perm" class="select" onchange="updateFuncPermHint()">
            <option value="HERDAR_CARGO" ${fPerm === 'HERDAR_CARGO' ? 'selected' : ''}>Seguir permissão do Cargo (Padrão)</option>
            <option value="SUPERIOR" ${fPerm === 'SUPERIOR' ? 'selected' : ''}>Cargo Superior — Ver, criar, editar e apagar</option>
            <option value="OPERACIONAL" ${fPerm === 'OPERACIONAL' ? 'selected' : ''}>Operacional — Ver, confirmar coleta/triagem e horários</option>
          </select>
        </div>
        <div class="col-span-2"><div id="f-perm-hint" class="tip-bar" style="font-size:12px;"></div></div>
        <div><label class="field-label">Matrícula *</label><input id="f-mat" class="input" required maxlength="10" value="${esc(f.matricula)}" /></div>
        <div><label class="field-label">CPF (11 dígitos) *</label><input id="f-cpf" class="input" required value="${esc(f.cpf)}" /></div>
        <div><label class="field-label">Telefone com DDD *</label><input id="f-tel" class="input" required value="${esc(phone)}" /></div>
        <div><label class="field-label">E-mail</label><input id="f-email" class="input" type="email" value="${esc(f.email || '')}" /></div>
      </div>
      <div class="form-grid-6" style="border-top:1px solid var(--border); padding-top:10px;">
        <div class="col-span-4"><input id="f-log" class="input" required value="${esc(addr.logradouro || '')}" placeholder="Logradouro *" /></div>
        <div class="col-span-2"><input id="f-num" class="input" required value="${esc(addr.numero || '')}" placeholder="Nº *" /></div>
        <div class="col-span-3"><input id="f-bai" class="input" required value="${esc(addr.bairro || '')}" placeholder="Bairro *" /></div>
        <div class="col-span-3"><input id="f-cmp" class="input" value="${esc(addr.complemento || '')}" placeholder="Complemento" /></div>
        <div class="col-span-3"><input id="f-cid" class="input" required value="${esc(addr.cidade || 'Garanhuns')}" placeholder="Cidade *" /></div>
        <div><input id="f-uf" class="input" required maxlength="2" value="${esc(addr.estado || 'PE')}" placeholder="UF" /></div>
        <div class="col-span-2"><input id="f-cep" class="input" required value="${esc(addr.cep || '')}" placeholder="CEP *" /></div>
      </div>
      <div class="modal-foot"><button type="button" class="btn" onclick="closeModal()">Cancelar</button><button type="submit" class="btn btn-primary">Salvar Funcionário</button></div>
    </form>
  `);
  updateFuncPermHint(fPerm, f.Cargo_idCargo);
  document.getElementById('func-form').onsubmit = (e) => {
    e.preventDefault();
    const cpf = onlyDigits(document.getElementById('f-cpf').value);
    const tel = onlyDigits(document.getElementById('f-tel').value);
    const cep = onlyDigits(document.getElementById('f-cep').value);
    const mat = document.getElementById('f-mat').value.trim();
    if (cpf.length !== 11 || tel.length < 10 || cep.length !== 8) return showToast('Verifique CPF (11), Telefone (10-11) e CEP (8).', 'error');
    if (isEdit) {
      Object.assign(f, {
        nomeCompleto: document.getElementById('f-nome').value.trim(),
        Cargo_idCargo: Number(document.getElementById('f-cargo').value),
        nivelPermissao: document.getElementById('f-perm').value,
        matricula: mat, cpf, email: document.getElementById('f-email').value.trim()
      });
      const a = getAddressesByUser(f.Usuario_idUsuario)[0];
      if (a) Object.assign(a, { logradouro: document.getElementById('f-log').value.trim(), numero: document.getElementById('f-num').value.trim(), bairro: document.getElementById('f-bai').value.trim(), complemento: document.getElementById('f-cmp').value.trim(), cidade: document.getElementById('f-cid').value.trim(), estado: document.getElementById('f-uf').value.trim().toUpperCase(), cep });
      const t = getPhonesByUser(f.Usuario_idUsuario)[0]; if (t) t.numeroTelefone = tel;
      saveDB(); closeModal(); renderCurrentPage(); showToast('Funcionário e permissões atualizados!');
    } else {
      if (db.Funcionario.some(x => x.matricula === mat)) return showToast('Matrícula já cadastrada.', 'error');
      const uid = db.nextIds.Usuario++;
      db.Usuario.push({ idUsuario: uid, tipoUsuario: 'FUNCIONARIO', login: null });
      db.Funcionario.push({ idFuncionario: db.nextIds.Funcionario++, nomeCompleto: document.getElementById('f-nome').value.trim(), cpf, matricula: mat, email: document.getElementById('f-email').value.trim(), nivelPermissao: document.getElementById('f-perm').value, Usuario_idUsuario: uid, Cargo_idCargo: Number(document.getElementById('f-cargo').value) });
      db.Endereco.push({ idEndereco: db.nextIds.Endereco++, logradouro: document.getElementById('f-log').value.trim(), numero: document.getElementById('f-num').value.trim(), complemento: document.getElementById('f-cmp').value.trim(), bairro: document.getElementById('f-bai').value.trim(), cidade: document.getElementById('f-cid').value.trim(), estado: document.getElementById('f-uf').value.trim().toUpperCase(), cep, Usuario_idUsuario: uid });
      db.Telefone.push({ idTelefone: db.nextIds.Telefone++, numeroTelefone: tel, Usuario_idUsuario: uid });
      saveDB(); closeModal(); renderCurrentPage(); showToast('Funcionário cadastrado!'); notifyRegistrationCompleted('Funcionário');
    }
  };
}
function updateFuncPermHint(initialPerm, initialCargoId) {
  const el = document.getElementById('f-perm-hint');
  if (!el) return;
  const sel = initialPerm || document.getElementById('f-perm')?.value || 'HERDAR_CARGO';
  let eff = sel;
  if (sel === 'HERDAR_CARGO') {
    const cid = initialCargoId || Number(document.getElementById('f-cargo')?.value);
    eff = getCargoPermission(db.Cargo.find(c => c.idCargo === cid));
  }
  const meta = PERMISSION_META[eff] || PERMISSION_META.OPERACIONAL;
  el.innerHTML = `<strong>Permissão efetiva (${meta.short}):</strong> ${meta.desc}`;
}

function openFuncionarioDetail(idFunc) {
  const f = db.Funcionario.find(x => x.idFuncionario === idFunc);
  if (!f) return;
  const eff = getFuncionarioEffectivePermission(f);
  openModal(f.nomeCompleto, `Matrícula ${f.matricula} • ${getCargoName(f.Cargo_idCargo)}`, `
    <div style="margin-bottom:4px;">${badge(PERMISSION_META[eff].label, PERMISSION_META[eff].color)}</div>
    ${renderContactsSection(f.Usuario_idUsuario, 'func', f.idFuncionario)}
  `);
}
function deleteFuncionario(idFunc) {
  if (!requireSuperior('excluir funcionários')) return;
  if (db.ordem_servico.some(o => o.Funcionario_idFuncionario === idFunc)) return showToast('Funcionário vinculado a OS (FK).', 'error');
  const f = db.Funcionario.find(x => x.idFuncionario === idFunc);
  confirmAction('Excluir Funcionário (RF14)', `Excluir "${f.nomeCompleto}" e seus endereços, telefones e horários?`, 'Excluir', () => {
    db.Endereco = db.Endereco.filter(x => x.Usuario_idUsuario !== f.Usuario_idUsuario);
    db.Telefone = db.Telefone.filter(x => x.Usuario_idUsuario !== f.Usuario_idUsuario);
    db.RegistrosDeHorarios = db.RegistrosDeHorarios.filter(r => r.Funcionario_idFuncionario !== idFunc);
    db.Funcionario = db.Funcionario.filter(x => x.idFuncionario !== idFunc);
    db.Usuario = db.Usuario.filter(x => x.idUsuario !== f.Usuario_idUsuario);
    saveDB(); renderCurrentPage(); showToast('Funcionário excluído.');
  });
}

function openPontoModal(idReg = null) {
  const isEdit = !!idReg;
  const reg = isEdit ? db.RegistrosDeHorarios.find(r => r.idRegistroHorario === idReg) : null;
  const hor = reg ? db.Horarios.find(h => h.idHorarios === reg.idHorarios) : null;
  const today = new Date().toISOString().slice(0, 10);
  const defFuncId = reg ? reg.Funcionario_idFuncionario : (currentUser?.idFuncionario || db.Funcionario[0]?.idFuncionario);

  openModal(isEdit ? 'Editar Horários de Início e Fim' : 'Definir Horários de Início e Fim', 'Tabelas Horarios e RegistrosDeHorarios (.mwb) — disponível para todos os cargos.', `
    <form id="ponto-form" style="display:flex; flex-direction:column; gap:12px;">
      <div class="form-grid">
        <div>
          <label class="field-label">Funcionário *</label>
          <select id="pt-f" class="select" ${!isSuperior() ? 'disabled' : ''}>
            ${db.Funcionario.map(f => `<option value="${f.idFuncionario}" ${f.idFuncionario === defFuncId ? 'selected' : ''}>${esc(f.nomeCompleto)}</option>`).join('')}
          </select>
        </div>
        <div><label class="field-label">Data *</label><input id="pt-d" class="input" type="date" value="${reg ? reg.data : today}" required /></div>
        <div><label class="field-label">Início (Entrada) *</label><input id="pt-e" class="input" type="time" required value="${hor ? hor.entrada : '08:00'}" /></div>
        <div><label class="field-label">Saída Almoço</label><input id="pt-sa" class="input" type="time" value="${hor ? hor.saidaAlmoco : '12:00'}" /></div>
        <div><label class="field-label">Volta Almoço</label><input id="pt-va" class="input" type="time" value="${hor ? hor.voltaAlmoco : '13:00'}" /></div>
        <div><label class="field-label">Fim (Saída) *</label><input id="pt-s" class="input" type="time" required value="${hor ? hor.saida : '17:00'}" /></div>
      </div>
      <div class="modal-foot"><button type="button" class="btn" onclick="closeModal()">Cancelar</button><button type="submit" class="btn btn-primary">Salvar Horários</button></div>
    </form>
  `);
  document.getElementById('ponto-form').onsubmit = (e) => {
    e.preventDefault();
    const funcId = isSuperior() ? Number(document.getElementById('pt-f').value) : defFuncId;
    const hData = {
      entrada: document.getElementById('pt-e').value,
      saidaAlmoco: document.getElementById('pt-sa').value,
      voltaAlmoco: document.getElementById('pt-va').value,
      saida: document.getElementById('pt-s').value
    };
    if (isEdit && reg) {
      reg.data = document.getElementById('pt-d').value;
      reg.Funcionario_idFuncionario = funcId;
      // Cria novo registro de Horarios se o antigo for compartilhado por outro ponto
      const shared = db.RegistrosDeHorarios.filter(r => r.idHorarios === reg.idHorarios).length > 1;
      if (hor && !shared) { Object.assign(hor, hData); }
      else {
        const hid = db.nextIds.Horarios++;
        db.Horarios.push({ idHorarios: hid, ...hData });
        reg.idHorarios = hid;
      }
      showToast('Horários de início e fim atualizados!');
    } else {
      const hid = db.nextIds.Horarios++;
      db.Horarios.push({ idHorarios: hid, ...hData });
      db.RegistrosDeHorarios.push({ idRegistroHorario: db.nextIds.RegistrosDeHorarios++, idHorarios: hid, data: document.getElementById('pt-d').value, Funcionario_idFuncionario: funcId });
      showToast('Horários de início e fim registrados!');
    }
    saveDB(); closeModal(); renderCurrentPage();
  };
}
function deletePonto(id) {
  if (!requireSuperior('excluir registros de horário')) return;
  db.RegistrosDeHorarios = db.RegistrosDeHorarios.filter(r => r.idRegistroHorario !== id);
  saveDB(); renderCurrentPage(); showToast('Registro de horário removido.');
}

// ============================================================================
// PÁGINA: MATERIAIS RECICLÁVEIS (RF31-RF34)
// ============================================================================
function renderMaterialsPage() {
  const sup = isSuperior();
  const q = (filters.materialSearch || '').toLowerCase().trim();
  const st = filters.materialStatus || 'TODOS';
  const list = db.material.filter(m => (st === 'TODOS' || m.status === st) && (!q || m.tipo.toLowerCase().includes(q) || String(m.id_material) === q));
  const hl = sup && tutState.active && tutState.phase === 2 && tutState.step === 0;
  return `
    ${renderPermissionBanner()}
    <div class="tip-bar fade-in"><strong>Ciclo do Material (RF31–RF34):</strong> Bruto Recebido → Triado → Tratado → Vendido. Operadores podem confirmar <strong>Triagem Completa</strong> e registrar a pesagem real.</div>
    <div class="toolbar fade-in">
      <div class="tabs">
        ${['TODOS', 'BRUTO_RECEBIDO', 'TRIADO', 'TRATADO', 'VENDIDO'].map(k => `<button class="tab-btn ${st === k ? 'active' : ''}" onclick="filters.materialStatus='${k}'; renderCurrentPage();">${k === 'TODOS' ? `Todos (${db.material.length})` : `${MATERIAL_STATUS[k].label} (${db.material.filter(m => m.status === k).length})`}</button>`).join('')}
      </div>
      ${sup ? `<button class="btn btn-primary ${hl ? 'tutorial-pulse' : ''}" onclick="openMaterialModal()">+ Novo Material</button>` : '<span class="badge">Confirmação de triagem liberada</span>'}
    </div>
    <div class="card fade-in" style="overflow:hidden;">
      <div style="padding:14px 16px; border-bottom:1px solid var(--border);">
        <input class="input" style="max-width:340px;" type="search" value="${esc(filters.materialSearch)}" oninput="filters.materialSearch=this.value; renderCurrentPage();" placeholder="Buscar por ID ou tipo (RF32)..." />
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>ID</th><th>Tipo / Categoria</th><th>Peso</th><th>Status</th><th style="text-align:right;">Ações</th></tr></thead>
          <tbody>
            ${list.map(m => {
              const info = MATERIAL_STATUS[m.status];
              const canOpAdvance = m.status === 'BRUTO_RECEBIDO' || m.status === 'TRIADO';
              return `
                <tr>
                  <td class="fw-bold tabular">#${m.id_material}</td>
                  <td class="fw-semi">${esc(m.tipo)}</td>
                  <td class="fw-bold tabular">${fmtKg(m.peso_kg)}</td>
                  <td>${badge(info.label, info.color)}</td>
                  <td style="text-align:right; white-space:nowrap;">
                    ${info.next && (sup || canOpAdvance) ? `<button class="btn btn-soft btn-sm" onclick="advanceMaterialStatus(${m.id_material})">${info.actionLabel}</button>` : ''}
                    ${sup ? `<button class="btn btn-sm" onclick="openMaterialModal(${m.id_material})">Editar</button> <button class="btn btn-sm text-danger" onclick="deleteMaterial(${m.id_material})">Excluir</button>` : (canOpAdvance ? `<button class="btn btn-sm" onclick="openConfirmTriageModal(${m.id_material})">Pesagem / Triagem</button>` : '')}
                  </td>
                </tr>`;
            }).join('') || '<tr><td colspan="5" style="text-align:center;" class="text-muted">Nenhum material encontrado.</td></tr>'}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function openConfirmTriageModal(id) {
  const m = db.material.find(x => x.id_material === id);
  if (!m) return;
  openModal(`Confirmar Triagem — Lote #${m.id_material} (RF33)`, `${m.tipo}`, `
    <form id="triage-form" style="display:flex; flex-direction:column; gap:12px;">
      <div><label class="field-label">Peso Efetivo Pesado (kg) *</label><input id="tr-p" class="input" type="number" step="0.001" min="0.01" required value="${esc(m.peso_kg)}" /></div>
      <div>
        <label class="field-label">Confirmar Etapa *</label>
        <select id="tr-s" class="select">
          <option value="TRIADO" ${m.status === 'BRUTO_RECEBIDO' || m.status === 'TRIADO' ? 'selected' : ''}>Triagem Completa (TRIADO)</option>
          <option value="TRATADO" ${m.status === 'TRATADO' ? 'selected' : ''}>Tratamento Concluído (TRATADO)</option>
        </select>
      </div>
      <div class="modal-foot"><button type="button" class="btn" onclick="closeModal()">Cancelar</button><button type="submit" class="btn btn-primary">Confirmar Triagem ✓</button></div>
    </form>
  `);
  document.getElementById('triage-form').onsubmit = (e) => {
    e.preventDefault();
    m.peso_kg = parseFloat(document.getElementById('tr-p').value) || m.peso_kg;
    m.status = document.getElementById('tr-s').value;
    saveDB(); closeModal(); renderCurrentPage();
    showToast(`Lote #${m.id_material} confirmado como ${MATERIAL_STATUS[m.status].label}!`);
  };
}

function openMaterialModal(id = null) {
  if (!requireSuperior(id ? 'editar cadastro completo de materiais' : 'cadastrar novos materiais')) return;
  const m = id ? db.material.find(x => x.id_material === id) : { tipo: '', peso_kg: '', status: 'BRUTO_RECEBIDO' };
  openModal(id ? 'Editar Material (RF33)' : 'Novo Material (RF31)', 'Tabela material', `
    <form id="mat-form" style="display:flex; flex-direction:column; gap:12px;">
      <div><label class="field-label">Tipo / Categoria *</label><input id="m-t" class="input" required value="${esc(m.tipo)}" placeholder="Ex: Plástico PET, Papelão, Alumínio..." /></div>
      <div class="form-grid">
        <div><label class="field-label">Peso (kg) *</label><input id="m-p" class="input" type="number" step="0.001" min="0.01" required value="${esc(m.peso_kg)}" /></div>
        <div><label class="field-label">Status *</label><select id="m-s" class="select">${Object.entries(MATERIAL_STATUS).map(([k, v]) => `<option value="${k}" ${m.status === k ? 'selected' : ''}>${v.label}</option>`).join('')}</select></div>
      </div>
      <div class="modal-foot"><button type="button" class="btn" onclick="closeModal()">Cancelar</button><button type="submit" class="btn btn-primary">Salvar</button></div>
    </form>
  `);
  document.getElementById('mat-form').onsubmit = (e) => {
    e.preventDefault();
    const d = { tipo: document.getElementById('m-t').value.trim(), peso_kg: parseFloat(document.getElementById('m-p').value) || 0, status: document.getElementById('m-s').value };
    if (id) Object.assign(m, d); else db.material.push({ id_material: db.nextIds.material++, ...d });
    saveDB(); closeModal(); renderCurrentPage(); showToast('Material salvo!');
  };
}
function advanceMaterialStatus(id) {
  const m = db.material.find(x => x.id_material === id);
  if (!m) return;
  const next = MATERIAL_STATUS[m.status].next;
  if (!next) return;
  if (next === 'VENDIDO' && !requireSuperior('marcar material como vendido')) return;
  m.status = next;
  saveDB(); renderCurrentPage();
  showToast(`Lote #${m.id_material} atualizado para ${MATERIAL_STATUS[m.status].label}!`);
}
function deleteMaterial(id) {
  if (!requireSuperior('excluir materiais')) return;
  confirmAction('Excluir Material (RF34)', `Remover o material #${id}?`, 'Excluir', () => {
    db.ordem_servico_material = db.ordem_servico_material.filter(l => l.material_id_material !== id);
    db.material = db.material.filter(m => m.id_material !== id);
    saveDB(); renderCurrentPage(); showToast('Material excluído.');
  });
}

// ============================================================================
// PÁGINA: ORDENS DE SERVIÇO + ROTA GPS (RF35-RF39)
// ============================================================================
function renderOrdersPage() {
  const sup = isSuperior();
  const q = (filters.osSearch || '').toLowerCase().trim();
  const ft = filters.osType || 'TODOS';
  const fs = filters.osStatus || 'TODOS';
  const hl = sup && tutState.active && tutState.phase === 2 && tutState.step === 1;
  const list = [...db.ordem_servico].sort((a, b) => b.id_os - a.id_os).filter(o =>
    (ft === 'TODOS' || o.tipo === ft) && (fs === 'TODOS' || o.status === fs) &&
    (!q || String(o.id_os) === q || getUserDisplayName(o.Usuario_idUsuario).toLowerCase().includes(q) || getFuncionarioName(o.Funcionario_idFuncionario).toLowerCase().includes(q))
  );

  return `
    ${renderPermissionBanner()}
    ${sup ? `
      <div class="grid-4 fade-in">
        <button class="card kpi-card ${hl ? 'tutorial-pulse' : ''}" style="text-align:left;" onclick="openOSModal('COLETA_CLIENTE')"><strong class="text-primary">+ Coleta de Cliente</strong><div class="kpi-sub">PF ou PJ (RF35)</div></button>
        <button class="card kpi-card" style="text-align:left;" onclick="openOSModal('LOCACAO_CACAMBA')"><strong class="text-primary">+ Locação de Caçamba</strong><div class="kpi-sub">Exclusivo PJ (RF36)</div></button>
        <button class="card kpi-card" style="text-align:left;" onclick="openOSModal('RECEBIMENTO_TERCEIRO')"><strong class="text-primary">+ Recebimento Terceiro</strong><div class="kpi-sub">Coletores parceiros</div></button>
        <button class="card kpi-card" style="text-align:left;" onclick="openOSModal('VENDA_MATERIAL')"><strong class="text-primary">+ Venda de Material</strong><div class="kpi-sub">Saída de lotes tratados</div></button>
      </div>
    ` : ''}

    <div class="card fade-in" style="overflow:hidden;">
      <div class="toolbar" style="padding:14px 16px; border-bottom:1px solid var(--border);">
        <input class="input" style="max-width:260px;" type="search" value="${esc(filters.osSearch)}" oninput="filters.osSearch=this.value; renderCurrentPage();" placeholder="Buscar por nº OS, cliente ou funcionário..." />
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <select class="select" style="width:auto;" onchange="filters.osType=this.value; renderCurrentPage();">
            <option value="TODOS">Todos os Tipos</option>
            ${Object.entries(OS_TYPES).map(([k, v]) => `<option value="${k}" ${ft === k ? 'selected' : ''}>${v.label}</option>`).join('')}
          </select>
          <select class="select" style="width:auto;" onchange="filters.osStatus=this.value; renderCurrentPage();">
            <option value="TODOS">Todos os Status</option>
            ${Object.entries(OS_STATUS).map(([k, v]) => `<option value="${k}" ${fs === k ? 'selected' : ''}>${v.label}</option>`).join('')}
          </select>
        </div>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Nº OS</th><th>Serviço</th><th>Solicitante</th><th>Responsável</th><th>Abertura</th><th>Status</th><th style="text-align:right;">Ações</th></tr></thead>
          <tbody>
            ${list.map(o => `
              <tr>
                <td class="fw-bold tabular">#${o.id_os}</td>
                <td><div class="fw-semi">${esc(OS_TYPES[o.tipo].label)}</div><div class="text-muted" style="font-size:11.5px;">${o.tipo === 'LOCACAO_CACAMBA' ? `${o.qtd_cacambas || 1} caçamba(s) • ${o.prazo_locacao_dias || 7} dias` : `${getMaterialsByOS(o.id_os).length} material(is)`}</div></td>
                <td>${esc(getUserDisplayName(o.Usuario_idUsuario))}</td>
                <td class="text-muted">${esc(getFuncionarioName(o.Funcionario_idFuncionario))}</td>
                <td class="tabular text-muted">${fmtDateBR(o.data_abertura)}</td>
                <td>${badge(OS_STATUS[o.status].label, OS_STATUS[o.status].color)}</td>
                <td style="text-align:right; white-space:nowrap;">
                  ${o.Endereco_idEndereco ? `<button class="btn btn-soft btn-sm" onclick="openOSDetail(${o.id_os}, true)" title="Ver coordenadas e abrir rota no Google Maps ou Waze">Rota GPS</button>` : ''}
                  <button class="btn btn-sm" onclick="openOSDetail(${o.id_os})">Detalhes</button>
                  ${o.status === 'ABERTA' || o.status === 'EM_ANDAMENTO' ? `<button class="btn btn-primary btn-sm" onclick="openConcludeOSModal(${o.id_os})">${OS_TYPES[o.tipo].confirmBtn}</button>` : ''}
                  ${sup && (o.status === 'ABERTA' || o.status === 'EM_ANDAMENTO') ? `<button class="btn btn-sm text-danger" onclick="openCancelOSModal(${o.id_os})">Cancelar</button>` : ''}
                </td>
              </tr>`).join('') || '<tr><td colspan="7" style="text-align:center;" class="text-muted">Nenhuma OS encontrada.</td></tr>'}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function openOSModal(defaultType = 'COLETA_CLIENTE', preselectUid = null) {
  if (!requireSuperior('abrir novas ordens de serviço')) return;
  const today = new Date().toISOString().slice(0, 10);
  openModal('Nova Ordem de Serviço', 'RF35 (Coleta), RF36 (Caçamba PJ), Recebimento de Terceiro e Venda.', `
    <form id="os-form" style="display:flex; flex-direction:column; gap:12px;">
      <div class="form-grid">
        <div><label class="field-label">Tipo de Serviço *</label><select id="os-tipo" class="select" onchange="updateOSFormByType()">${Object.entries(OS_TYPES).map(([k, v]) => `<option value="${k}" ${k === defaultType ? 'selected' : ''}>${v.label}</option>`).join('')}</select></div>
        <div><label class="field-label">Funcionário Responsável *</label><select id="os-func" class="select">${db.Funcionario.map(f => `<option value="${f.idFuncionario}">${esc(f.nomeCompleto)}</option>`).join('')}</select></div>
      </div>
      <div id="os-rule-alert" class="tip-bar hidden"></div>
      <div class="form-grid">
        <div><label id="os-u-lbl" class="field-label">Solicitante *</label><select id="os-user" class="select" required onchange="refreshOSAddress()"></select></div>
        <div><label class="field-label">Endereço</label><select id="os-addr" class="select"></select></div>
      </div>
      <div id="os-cac" class="form-grid hidden" style="padding:12px; background:var(--surface-alt); border:1px solid var(--border); border-radius:10px;">
        <div><label class="field-label">Qtd. Caçambas *</label><input id="os-qtd" class="input" type="number" min="1" value="1" /></div>
        <div><label class="field-label">Prazo (dias) *</label><input id="os-prazo" class="input" type="number" min="1" value="7" /></div>
      </div>
      <div id="os-mats" style="padding:12px; background:var(--surface-alt); border:1px solid var(--border); border-radius:10px;">
        <div class="fw-semi" style="font-size:12px; margin-bottom:6px;">Vincular Materiais Existentes:</div>
        <div id="os-mat-list" style="max-height:110px; overflow-y:auto; display:flex; flex-direction:column; gap:4px; font-size:12px;"></div>
        <div style="margin-top:8px; padding-top:8px; border-top:1px solid var(--border); display:grid; grid-template-columns:2fr 1fr; gap:8px;">
          <input id="os-nm-t" class="input" placeholder="Ou criar lote rápido (ex: Papelão)" />
          <input id="os-nm-p" class="input" type="number" step="0.1" placeholder="Peso kg" />
        </div>
      </div>
      <div class="form-grid">
        <div><label class="field-label">Data Abertura *</label><input id="os-data" class="input" type="date" value="${today}" required /></div>
        <div><label class="field-label">Status Inicial</label><select id="os-st" class="select"><option value="ABERTA">Aberta</option><option value="EM_ANDAMENTO">Em Andamento</option></select></div>
      </div>
      <div><label class="field-label">Observações</label><textarea id="os-obs" class="textarea" rows="2"></textarea></div>
      <div class="modal-foot"><button type="button" class="btn" onclick="closeModal()">Cancelar</button><button type="submit" class="btn btn-primary">Criar OS</button></div>
    </form>
  `);
  updateOSFormByType(preselectUid);
  document.getElementById('os-form').onsubmit = (e) => {
    e.preventDefault();
    const tipo = document.getElementById('os-tipo').value;
    const uid = Number(document.getElementById('os-user').value);
    const u = db.Usuario.find(x => x.idUsuario === uid);
    if (tipo === 'LOCACAO_CACAMBA' && u?.tipoUsuario !== 'CLIENTE_PJ') return showToast('Regra RF36: Locação de Caçamba é exclusiva para Cliente PJ!', 'error');
    const osId = db.nextIds.ordem_servico++;
    db.ordem_servico.push({
      id_os: osId, data_abertura: document.getElementById('os-data').value, data_conclusao: null, tipo, status: document.getElementById('os-st').value,
      Funcionario_idFuncionario: Number(document.getElementById('os-func').value), Usuario_idUsuario: uid, Endereco_idEndereco: Number(document.getElementById('os-addr').value) || null,
      qtd_cacambas: tipo === 'LOCACAO_CACAMBA' ? Number(document.getElementById('os-qtd').value || 1) : null,
      prazo_locacao_dias: tipo === 'LOCACAO_CACAMBA' ? Number(document.getElementById('os-prazo').value || 7) : null,
      observacoes: document.getElementById('os-obs').value.trim()
    });
    if (tipo !== 'LOCACAO_CACAMBA') {
      document.querySelectorAll('.os-chk:checked').forEach(el => {
        const m = db.material.find(x => x.id_material === Number(el.value));
        if (m) db.ordem_servico_material.push({ ordem_servico_id_os: osId, material_id_material: m.id_material, peso_efetivo_kg: m.peso_kg });
      });
      const nt = document.getElementById('os-nm-t').value.trim(), np = parseFloat(document.getElementById('os-nm-p').value);
      if (nt && np > 0) {
        const mid = db.nextIds.material++;
        db.material.push({ id_material: mid, tipo: nt, peso_kg: np, status: 'BRUTO_RECEBIDO' });
        db.ordem_servico_material.push({ ordem_servico_id_os: osId, material_id_material: mid, peso_efetivo_kg: np });
      }
    }
    saveDB(); closeModal(); renderCurrentPage(); showToast(`OS #${osId} gerada com sucesso!`);
  };
}
function updateOSFormByType(preUid = null) {
  const tipo = document.getElementById('os-tipo').value;
  const alertEl = document.getElementById('os-rule-alert');
  let users = [];
  if (tipo === 'LOCACAO_CACAMBA') {
    alertEl.innerHTML = '<strong>Regra RF36:</strong> Somente Clientes Pessoa Jurídica (PJ) podem alugar caçambas.'; alertEl.classList.remove('hidden');
    document.getElementById('os-cac').classList.remove('hidden'); document.getElementById('os-mats').classList.add('hidden');
    users = db.Usuario.filter(u => u.tipoUsuario === 'CLIENTE_PJ');
  } else {
    document.getElementById('os-cac').classList.add('hidden'); document.getElementById('os-mats').classList.remove('hidden');
    if (tipo === 'RECEBIMENTO_TERCEIRO') { alertEl.innerHTML = '<strong>Terceiro (.mwb):</strong> Entrega de recicláveis por coletor parceiro.'; alertEl.classList.remove('hidden'); users = db.Usuario.filter(u => u.tipoUsuario === 'TERCEIRO'); }
    else if (tipo === 'VENDA_MATERIAL') { alertEl.innerHTML = '<strong>Venda:</strong> Ao concluir, materiais vinculados passam para VENDIDO.'; alertEl.classList.remove('hidden'); users = db.Usuario.filter(u => u.tipoUsuario === 'CLIENTE_PJ' || u.tipoUsuario === 'CLIENTE_PF'); }
    else { alertEl.classList.add('hidden'); users = db.Usuario.filter(u => u.tipoUsuario === 'CLIENTE_PF' || u.tipoUsuario === 'CLIENTE_PJ'); }
  }
  document.getElementById('os-user').innerHTML = users.map(u => `<option value="${u.idUsuario}" ${preUid === u.idUsuario ? 'selected' : ''}>${esc(getUserDisplayName(u.idUsuario))}</option>`).join('') || '<option value="">Nenhum cadastro compatível</option>';
  document.getElementById('os-mat-list').innerHTML = db.material.filter(m => m.status !== 'VENDIDO').map(m => `
    <label style="display:flex; justify-content:space-between; cursor:pointer;"><span><input type="checkbox" class="os-chk" value="${m.id_material}" /> #${m.id_material} ${esc(m.tipo)}</span><span class="text-muted tabular">${fmtKg(m.peso_kg)}</span></label>`).join('');
  refreshOSAddress();
}
function refreshOSAddress() {
  const uid = Number(document.getElementById('os-user').value);
  const addrs = getAddressesByUser(uid);
  document.getElementById('os-addr').innerHTML = addrs.map(a => `<option value="${a.idEndereco}">${esc(a.logradouro)}, ${esc(a.numero)} — ${esc(a.bairro)}</option>`).join('') || '<option value="">Sem endereço</option>';
}

function getAddressCoords(addr) {
  if (!addr) return null;
  if (typeof addr.latitude === 'number' && typeof addr.longitude === 'number' && !isNaN(addr.latitude) && !isNaN(addr.longitude)) {
    return { lat: addr.latitude, lng: addr.longitude, isEstimated: false };
  }
  const b = (addr.bairro || '').toLowerCase();
  const presets = [
    ['heli', -8.8861, -36.4882], ['boa vista', -8.8976, -36.4922],
    ['magano', -8.8942, -36.5123], ['alu', -8.9021, -36.4865],
    ['centro', -8.8907, -36.4966], ['sao jose', -8.8825, -36.4981],
    ['são josé', -8.8825, -36.4981], ['indiano', -8.8884, -36.4775]
  ];
  const match = presets.find(([k]) => b.includes(k));
  const baseLat = match ? match[1] : -8.8907;
  const baseLng = match ? match[2] : -36.4966;
  const seed = Number(addr.idEndereco || 1);
  return {
    lat: Number((baseLat + ((seed % 7) - 3) * 0.0008).toFixed(6)),
    lng: Number((baseLng + ((seed % 5) - 2) * 0.0009).toFixed(6)),
    isEstimated: true
  };
}
function copyCoords(coordStr) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(coordStr).then(
      () => showToast(`Coordenadas copiadas: ${coordStr}`),
      () => showToast(`Coordenadas: ${coordStr}`, 'info')
    );
  } else {
    showToast(`Coordenadas: ${coordStr}`, 'info');
  }
}
function toggleOSRouteBox() { document.getElementById('os-gps-box')?.classList.toggle('hidden'); }
function toggleOSCoordsEdit() {
  if (!requireSuperior('editar coordenadas fixas do endereço')) return;
  document.getElementById('os-gps-edit')?.classList.toggle('hidden');
}
function saveOSAddressCoords(e, idEndereco, id_os) {
  e.preventDefault();
  if (!requireSuperior('salvar coordenadas do endereço')) return;
  const lat = parseFloat(document.getElementById('gps-lat-input').value);
  const lng = parseFloat(document.getElementById('gps-lng-input').value);
  if (isNaN(lat) || isNaN(lng) || lat < -90 || lat > 90 || lng < -180 || lng > 180) {
    return showToast('Coordenadas inválidas. Verifique Latitude e Longitude.', 'error');
  }
  const addr = db.Endereco.find(x => x.idEndereco === idEndereco);
  if (addr) {
    addr.latitude = Number(lat.toFixed(6));
    addr.longitude = Number(lng.toFixed(6));
    saveDB();
    showToast('Coordenadas GPS atualizadas!');
    openOSDetail(id_os, true);
  }
}

function setOSInProgress(id) {
  const o = db.ordem_servico.find(x => x.id_os === id);
  if (o) {
    o.status = 'EM_ANDAMENTO';
    saveDB(); renderCurrentPage(); openOSDetail(id);
    showToast(`OS #${id} iniciada (Em Andamento)!`, 'info');
  }
}

function openOSDetail(id, showRouteInitially = false) {
  const sup = isSuperior();
  const o = db.ordem_servico.find(x => x.id_os === id); if (!o) return;
  const addr = db.Endereco.find(e => e.idEndereco === o.Endereco_idEndereco);
  const mats = getMaterialsByOS(id);
  const coords = getAddressCoords(addr);
  const fullAddress = addr ? `${addr.logradouro}, ${addr.numero}, ${addr.bairro}, ${addr.cidade} - ${addr.estado}, ${fmtCEP(addr.cep)}` : '';
  const coordText = coords ? `${coords.lat.toFixed(6)}, ${coords.lng.toFixed(6)}` : '';
  const gmapsCoordsUrl = coords ? `https://www.google.com/maps/dir/?api=1&destination=${coords.lat},${coords.lng}&travelmode=driving` : '';
  const gmapsAddrUrl = fullAddress ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(fullAddress)}&travelmode=driving` : '';
  const wazeUrl = coords ? `https://waze.com/ul?ll=${coords.lat},${coords.lng}&navigate=yes` : '';

  openModal(`Ordem de Serviço #${o.id_os}`, `${OS_TYPES[o.tipo].label} • Aberta em ${fmtDateBR(o.data_abertura)}`, `
    <div>${badge(OS_STATUS[o.status].label, OS_STATUS[o.status].color)} ${o.data_conclusao ? `<span class="text-muted" style="margin-left:8px; font-size:12px;">Concluída em ${fmtDateBR(o.data_conclusao)}</span>` : ''}</div>
    <div class="grid-2" style="padding:12px; background:var(--surface-alt); border:1px solid var(--border); border-radius:12px; font-size:12.5px;">
      <div><span class="text-muted">Solicitante:</span><br/><strong>${esc(getUserDisplayName(o.Usuario_idUsuario))}</strong></div>
      <div><span class="text-muted">Responsável:</span><br/><strong>${esc(getFuncionarioName(o.Funcionario_idFuncionario))}</strong></div>
      <div class="col-span-2 toolbar" style="align-items:flex-start;">
        <div>
          <span class="text-muted">Endereço do Serviço:</span><br/>
          <strong>${addr ? `${esc(addr.logradouro)}, ${esc(addr.numero)} — ${esc(addr.bairro)}, ${esc(addr.cidade)}/${esc(addr.estado)}` : '—'}</strong>
        </div>
        ${addr ? `<button type="button" class="btn btn-primary btn-sm" onclick="toggleOSRouteBox()">Ver Coordenadas e Rota</button>` : ''}
      </div>
      ${o.tipo === 'LOCACAO_CACAMBA' ? `<div><span class="text-muted">Qtd. Caçambas:</span><br/><strong>${o.qtd_cacambas || 1} un.</strong></div><div><span class="text-muted">Prazo Locação:</span><br/><strong>${o.prazo_locacao_dias || 7} dias</strong></div>` : ''}
      ${o.observacoes ? `<div class="col-span-2"><span class="text-muted">Observações:</span><br/>${esc(o.observacoes)}</div>` : ''}
      ${o.justificativa_cancelamento ? `<div class="col-span-2 text-danger"><strong>Justificativa:</strong> ${esc(o.justificativa_cancelamento)}</div>` : ''}
    </div>

    ${addr && coords ? `
      <div id="os-gps-box" class="${showRouteInitially ? '' : 'hidden'} fade-in" style="padding:14px; background:var(--primary-soft); border:1.5px solid var(--primary); border-radius:14px; display:flex; flex-direction:column; gap:10px; font-size:12.5px;">
        <div class="toolbar">
          <div>
            <strong>Coordenadas e Navegação do Motorista (GPS)</strong>
            <div class="text-muted" style="font-size:11.5px;">${coords.isEstimated ? 'Coordenada estimada pelo bairro.' : 'Coordenadas prontas para iniciar a direção.'}</div>
          </div>
          ${sup ? `<button type="button" class="btn btn-sm" onclick="toggleOSCoordsEdit()">Ajustar GPS</button>` : ''}
        </div>

        <div class="toolbar" style="padding:10px 12px; background:var(--surface); border:1px solid var(--border); border-radius:10px;">
          <div style="display:flex; gap:18px; flex-wrap:wrap;" class="tabular">
            <div><span class="text-muted" style="display:block; font-size:11px;">Latitude</span><strong class="mono" style="font-size:13.5px;">${coords.lat.toFixed(6)}</strong></div>
            <div><span class="text-muted" style="display:block; font-size:11px;">Longitude</span><strong class="mono" style="font-size:13.5px;">${coords.lng.toFixed(6)}</strong></div>
          </div>
          <button type="button" class="btn btn-sm" onclick="copyCoords('${coordText}')">Copiar coordenadas</button>
        </div>

        <form id="os-gps-edit" class="hidden" onsubmit="saveOSAddressCoords(event, ${addr.idEndereco}, ${o.id_os})" style="display:grid; grid-template-columns:1fr 1fr auto; gap:8px; align-items:end; padding:10px; background:var(--surface); border:1px solid var(--border); border-radius:10px;">
          <div><label class="field-label">Latitude</label><input id="gps-lat-input" class="input mono" type="number" step="0.000001" required value="${coords.lat.toFixed(6)}" /></div>
          <div><label class="field-label">Longitude</label><input id="gps-lng-input" class="input mono" type="number" step="0.000001" required value="${coords.lng.toFixed(6)}" /></div>
          <button type="submit" class="btn btn-primary btn-sm">Salvar</button>
        </form>

        <div class="grid-2">
          <a href="${gmapsCoordsUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="text-decoration:none;">Abrir Rota no Google Maps ↗</a>
          <a href="${wazeUrl}" target="_blank" rel="noopener noreferrer" class="btn" style="text-decoration:none; border-color:var(--primary); color:var(--primary);">Abrir Rota no Waze ↗</a>
        </div>
        <div style="text-align:right; font-size:11.5px;">
          <a href="${gmapsAddrUrl}" target="_blank" rel="noopener noreferrer" style="color:var(--primary); font-weight:600;">Ou navegar pelo endereço escrito no Google Maps ↗</a>
        </div>
      </div>
    ` : ''}

    ${mats.length ? `<div style="font-size:12.5px;"><strong>Materiais vinculados:</strong>${mats.map(i => `<div class="toolbar" style="margin-top:6px; padding:8px; border:1px solid var(--border); border-radius:8px;"><span>#${i.material.id_material} ${esc(i.material.tipo)}</span><strong class="tabular">${fmtKg(i.peso_efetivo_kg || i.material.peso_kg)}</strong></div>`).join('')}</div>` : ''}
    ${o.status === 'ABERTA' || o.status === 'EM_ANDAMENTO' ? `
      <div class="modal-foot">
        ${o.status === 'ABERTA' ? `<button class="btn" onclick="setOSInProgress(${o.id_os})">Iniciar Serviço</button>` : ''}
        <button class="btn btn-primary" onclick="openConcludeOSModal(${o.id_os})">${OS_TYPES[o.tipo].confirmBtn} (RF38)</button>
        ${sup ? `<button class="btn text-danger" onclick="openCancelOSModal(${o.id_os})">Cancelar OS (RF39)</button>` : ''}
      </div>` : ''}
  `);
}

function openConcludeOSModal(id) {
  const sup = isSuperior();
  const o = db.ordem_servico.find(x => x.id_os === id); if (!o) return;
  const mats = getMaterialsByOS(id);
  openModal(`${OS_TYPES[o.tipo].confirmBtn} — OS #${id} (RF38)`, 'Informe a pesagem real coletada e confirme a conclusão do serviço.', `
    <form id="conc-form" style="display:flex; flex-direction:column; gap:12px;">
      ${sup ? `
        <div>
          <label class="field-label">Funcionário Responsável</label>
          <select id="cos-func" class="select">
            ${db.Funcionario.map(f => `<option value="${f.idFuncionario}" ${f.idFuncionario === o.Funcionario_idFuncionario ? 'selected' : ''}>${esc(f.nomeCompleto)}</option>`).join('')}
          </select>
        </div>
      ` : ''}
      ${mats.map(i => `<div class="toolbar" style="padding:8px; border:1px solid var(--border); border-radius:8px;"><span>#${i.material.id_material} ${esc(i.material.tipo)}</span><input type="number" step="0.001" data-mid="${i.material.id_material}" value="${i.peso_efetivo_kg || i.material.peso_kg}" class="input cos-p tabular" style="width:110px;" /></div>`).join('') || '<p class="text-muted" style="margin:0;">A OS será confirmada como Concluída com a data de hoje.</p>'}
      <div class="modal-foot"><button type="button" class="btn" onclick="closeModal()">Voltar</button><button type="submit" class="btn btn-primary">Confirmar Conclusão ✓</button></div>
    </form>
  `);
  document.getElementById('conc-form').onsubmit = (e) => {
    e.preventDefault();
    if (sup && document.getElementById('cos-func')) o.Funcionario_idFuncionario = Number(document.getElementById('cos-func').value);
    o.status = 'CONCLUIDA'; o.data_conclusao = new Date().toISOString().slice(0, 10);
    document.querySelectorAll('.cos-p').forEach(inp => {
      const mid = Number(inp.dataset.mid), p = parseFloat(inp.value) || 0;
      const l = db.ordem_servico_material.find(x => x.ordem_servico_id_os === id && x.material_id_material === mid); if (l) l.peso_efetivo_kg = p;
      const m = db.material.find(x => x.id_material === mid); if (m) { m.peso_kg = p; if (o.tipo === 'VENDA_MATERIAL') m.status = 'VENDIDO'; }
    });
    saveDB(); closeModal(); renderCurrentPage(); showToast(`OS #${id} confirmada e concluída!`);
  };
}
function openCancelOSModal(id) {
  if (!requireSuperior('cancelar ordens de serviço')) return;
  openModal(`Cancelar OS #${id} (RF39)`, 'Informe a justificativa do cancelamento.', `
    <form id="can-form" style="display:flex; flex-direction:column; gap:12px;">
      <textarea id="can-j" class="textarea" rows="3" required placeholder="Motivo do cancelamento..."></textarea>
      <div class="modal-foot"><button type="button" class="btn" onclick="closeModal()">Voltar</button><button type="submit" class="btn btn-danger">Confirmar Cancelamento</button></div>
    </form>
  `);
  document.getElementById('can-form').onsubmit = (e) => {
    e.preventDefault();
    const o = db.ordem_servico.find(x => x.id_os === id);
    if (o) { o.status = 'CANCELADA'; o.justificativa_cancelamento = document.getElementById('can-j').value.trim(); saveDB(); closeModal(); renderCurrentPage(); showToast(`OS #${id} cancelada.`, 'warning'); }
  };
}

// ============================================================================
// PÁGINA: BANCO DE DADOS (12 TABELAS + EXPORTAÇÃO SQL)
// ============================================================================
const TABLES = ['Usuario', 'Cargo', 'Funcionario', 'tb_pessoa_fisica', 'tb_pessoa_juridica', 'Endereco', 'Telefone', 'Horarios', 'RegistrosDeHorarios', 'material', 'ordem_servico', 'ordem_servico_material'];
function renderDatabasePage() {
  const sup = isSuperior();
  const sel = subTab.dbTable || 'Usuario';
  const rows = db[sel] || [];
  const cols = rows.length ? Object.keys(rows[0]) : [];
  return `
    ${renderPermissionBanner()}
    <div class="card card-pad toolbar fade-in">
      <div><strong>12 Tabelas Normalizadas (DIAGRAMA_ATUAL_16-11-26.mwb)</strong><div class="text-muted" style="font-size:12px;">Espelho em tempo real dos dados cadastrados no MVP.</div></div>
      <div style="display:flex; gap:8px; flex-wrap:wrap;">
        <button class="btn btn-primary" onclick="exportSQLDump()">Baixar Dump SQL (.sql)</button>
        ${sup ? `<button class="btn" onclick="resetDemoDatabase()">Restaurar Dados Demo</button>` : ''}
      </div>
    </div>
    <div class="grid-4 fade-in">
      ${TABLES.map(t => `<button class="tab-btn ${sel === t ? 'active' : ''}" style="display:flex; justify-content:space-between; border:1px solid var(--border);" onclick="subTab.dbTable='${t}'; renderCurrentPage();"><span class="mono">${t}</span><span class="tabular">${(db[t] || []).length}</span></button>`).join('')}
    </div>
    <div class="card fade-in" style="overflow:hidden;">
      <div style="padding:12px 16px; border-bottom:1px solid var(--border); font-weight:700;" class="mono">${sel} (${rows.length} registros)</div>
      <div class="table-wrap">
        <table>
          <thead><tr>${cols.map(c => `<th class="mono">${esc(c)}</th>`).join('')}</tr></thead>
          <tbody>${rows.map(r => `<tr>${cols.map(c => `<td class="mono">${r[c] == null || r[c] === '' ? '<span class="text-muted">NULL</span>' : esc(r[c])}</td>`).join('')}</tr>`).join('') || '<tr><td class="text-muted">Vazio</td></tr>'}</tbody>
        </table>
      </div>
    </div>
  `;
}
function exportSQLDump() {
  const q = v => v == null || v === '' ? 'NULL' : (typeof v === 'number' ? String(v) : `'${String(v).replace(/'/g, "''")}'`);
  let sql = `-- ReciclAgreste Dump SQL\nUSE reciclagreste;\n\n`;
  TABLES.forEach(t => {
    const rows = db[t] || []; if (!rows.length) return;
    const cols = Object.keys(rows[0]);
    rows.forEach(r => { sql += `INSERT INTO ${t} (${cols.join(', ')}) VALUES (${cols.map(c => q(r[c])).join(', ')});\n`; });
    sql += '\n';
  });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([sql], { type: 'text/sql' }));
  a.download = 'reciclagreste_dados_mvp.sql'; a.click();
  showToast('Dump SQL baixado com sucesso!');
}
function resetDemoDatabase() {
  if (!requireSuperior('restaurar os dados do banco')) return;
  confirmAction('Restaurar Dados Iniciais', 'Restaurar as 12 tabelas para os dados de exemplo de Garanhuns/PE?', 'Restaurar', () => {
    db = getSeedData(); saveDB(); renderCurrentPage(); showToast('Dados iniciais restaurados!');
  });
}

// ============================================================================
// CENTRAL DE AJUDA
// ============================================================================
function openHelpModal() {
  openModal('Central de Ajuda — ReciclAgreste', 'Orientações rápidas, permissões e tutoriais.', `
    <div class="toolbar" style="padding:12px; background:var(--primary-soft); border-radius:12px;">
      <div><strong>Precisa de um passo a passo guiado?</strong><div class="text-muted" style="font-size:12px;">Tutoriais opcionais disponíveis a qualquer momento.</div></div>
      <div style="display:flex; gap:6px; flex-wrap:wrap;">
        <button class="btn btn-primary btn-sm" onclick="startTutorial(1)">Tutorial 1 (Cadastros)</button>
        <button class="btn btn-sm" onclick="startTutorial(2)">Tutorial 2 (Serviços)</button>
      </div>
    </div>
    <details open style="padding:10px; border:1px solid var(--border); border-radius:12px;">
      <summary class="fw-semi" style="cursor:pointer;">1. Como funcionam os Níveis de Permissão?</summary>
      <p class="text-muted" style="margin:6px 0 0; font-size:12.5px;">Em <strong>Funcionários & Cargos</strong>, ao editar um Cargo ou Funcionário você escolhe entre <strong>Cargo Superior</strong> (Coordenadores/Supervisores — acesso total para ver, criar, editar e apagar) e <strong>Operacional</strong> (demais cargos — visualizam tudo e fazem confirmações simples: confirmar coleta feita, triagem completa e horários de início e fim). Use o botão <strong>Trocar</strong> no menu lateral para testar ao vivo!</p>
    </details>
    <details style="padding:10px; border:1px solid var(--border); border-radius:12px;">
      <summary class="fw-semi" style="cursor:pointer;">2. Onde ficam os Terceiros (coletores parceiros)?</summary>
      <p class="text-muted" style="margin:6px 0 0; font-size:12.5px;">Na aba <strong>Clientes & Terceiros → Terceiros / Coletores</strong> (unificados via <code>Usuario.tipoUsuario = 'TERCEIRO'</code>) e vinculados nas OS do tipo <strong>Recebimento de Terceiro</strong>.</p>
    </details>
    <details style="padding:10px; border:1px solid var(--border); border-radius:12px;">
      <summary class="fw-semi" style="cursor:pointer;">3. Por que só PJ aparece na Locação de Caçamba?</summary>
      <p class="text-muted" style="margin:6px 0 0; font-size:12.5px;">Regra do <strong>RF36</strong>: o aluguel de caçambas é exclusivo para <strong>Clientes Pessoa Jurídica (PJ)</strong>.</p>
    </details>
  `);
}

-- ============================================================================
-- RECICLAGRESTE - Sistema de Gestão de Reciclagem
-- IFPE - Campus Garanhuns | ADS 2º Período | Banco de Dados I
-- Docente: Paulo Perris
-- Discentes: Raniel Honorato da Silva, Vinicius da Silva Tavares, Fellipe Branco de Siqueira
--
-- Script DDL + DML baseado no diagrama DIAGRAMA_ATUAL_16-11-26.mwb (12 tabelas)
-- e nos Requisitos Funcionais RF01 a RF39.
-- ============================================================================

CREATE DATABASE IF NOT EXISTS reciclagreste
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_unicode_ci;

USE reciclagreste;

-- ----------------------------------------------------------------------------
-- 1. Usuario (Superclasse central que unifica Funcionários, Clientes PF/PJ e Terceiros)
-- Ajuste sugerido sobre o .mwb: adicionado AUTO_INCREMENT em idUsuario e
-- colunas de acesso opcionais (login/senha_hash) para atender ao RF06.
-- ----------------------------------------------------------------------------
CREATE TABLE Usuario (
  idUsuario INT NOT NULL AUTO_INCREMENT,
  tipoUsuario ENUM('FUNCIONARIO', 'CLIENTE_PF', 'CLIENTE_PJ', 'TERCEIRO', 'ADMIN') NOT NULL,
  login VARCHAR(60) NULL UNIQUE,
  senhaHash VARCHAR(255) NULL,
  ativo TINYINT(1) NOT NULL DEFAULT 1,
  PRIMARY KEY (idUsuario)
) ENGINE=InnoDB;

-- ----------------------------------------------------------------------------
-- 2. Cargo (RF07 a RF10)
-- ----------------------------------------------------------------------------
CREATE TABLE Cargo (
  idCargo INT NOT NULL AUTO_INCREMENT,
  nomeCargo VARCHAR(100) NOT NULL,
  valorSalario DOUBLE NOT NULL,
  descricao TEXT NOT NULL,
  nivelPermissao ENUM('SUPERIOR', 'OPERACIONAL') NOT NULL DEFAULT 'OPERACIONAL',
  PRIMARY KEY (idCargo)
) ENGINE=InnoDB;

-- ----------------------------------------------------------------------------
-- 3. Funcionario (RF11 a RF14)
-- ----------------------------------------------------------------------------
CREATE TABLE Funcionario (
  idFuncionario INT NOT NULL AUTO_INCREMENT,
  nomeCompleto VARCHAR(100) NOT NULL,
  cpf VARCHAR(11) NOT NULL,
  matricula VARCHAR(10) NULL,
  email VARCHAR(150) NULL,
  nivelPermissao ENUM('HERDAR_CARGO', 'SUPERIOR', 'OPERACIONAL') NOT NULL DEFAULT 'HERDAR_CARGO',
  Usuario_idUsuario INT NOT NULL,
  Cargo_idCargo INT NOT NULL,
  PRIMARY KEY (idFuncionario),
  UNIQUE INDEX uq_funcionario_matricula (matricula),
  UNIQUE INDEX uq_funcionario_cpf (cpf),
  INDEX fk_Funcionario_Usuario1_idx (Usuario_idUsuario),
  INDEX fk_Funcionario_Cargo1_idx (Cargo_idCargo),
  CONSTRAINT fk_Funcionario_Usuario1
    FOREIGN KEY (Usuario_idUsuario) REFERENCES Usuario (idUsuario)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_Funcionario_Cargo1
    FOREIGN KEY (Cargo_idCargo) REFERENCES Cargo (idCargo)
    ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB;

-- ----------------------------------------------------------------------------
-- 4. Endereco (RF15 a RF18 + endereços de PF, PJ e Terceiros via Usuario)
-- ----------------------------------------------------------------------------
CREATE TABLE Endereco (
  idEndereco INT NOT NULL AUTO_INCREMENT,
  logradouro VARCHAR(150) NOT NULL,
  numero VARCHAR(20) NOT NULL,
  complemento VARCHAR(100) NULL,
  bairro VARCHAR(100) NOT NULL,
  cidade VARCHAR(100) NOT NULL,
  estado CHAR(2) NOT NULL,
  cep VARCHAR(8) NOT NULL,
  latitude DECIMAL(9,6) NULL,
  longitude DECIMAL(9,6) NULL,
  Usuario_idUsuario INT NOT NULL,
  PRIMARY KEY (idEndereco),
  INDEX fk_Endereco_Usuario1_idx (Usuario_idUsuario),
  CONSTRAINT fk_Endereco_Usuario1
    FOREIGN KEY (Usuario_idUsuario) REFERENCES Usuario (idUsuario)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

-- ----------------------------------------------------------------------------
-- 5. Telefone (RF19 a RF22 + telefones de PF, PJ e Terceiros via Usuario)
-- ----------------------------------------------------------------------------
CREATE TABLE Telefone (
  idTelefone INT NOT NULL AUTO_INCREMENT,
  numeroTelefone VARCHAR(11) NOT NULL,
  Usuario_idUsuario INT NOT NULL,
  PRIMARY KEY (idTelefone),
  INDEX fk_Telefone_Usuario1_idx (Usuario_idUsuario),
  CONSTRAINT fk_Telefone_Usuario1
    FOREIGN KEY (Usuario_idUsuario) REFERENCES Usuario (idUsuario)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

-- ----------------------------------------------------------------------------
-- 6. Horarios (Jornada de trabalho prevista / realizada - presente no .mwb)
-- ----------------------------------------------------------------------------
CREATE TABLE Horarios (
  idHorarios INT NOT NULL AUTO_INCREMENT,
  entrada VARCHAR(5) NULL,
  saidaAlmoco VARCHAR(5) NULL,
  voltaAlmoco VARCHAR(5) NULL,
  saida VARCHAR(5) NULL,
  PRIMARY KEY (idHorarios)
) ENGINE=InnoDB;

-- ----------------------------------------------------------------------------
-- 7. RegistrosDeHorarios (Folha de ponto por funcionário e data - presente no .mwb)
-- ----------------------------------------------------------------------------
CREATE TABLE RegistrosDeHorarios (
  idRegistroHorario INT NOT NULL AUTO_INCREMENT,
  idHorarios INT NOT NULL,
  data DATE NOT NULL,
  Funcionario_idFuncionario INT NOT NULL,
  PRIMARY KEY (idRegistroHorario),
  INDEX fk_RegistrosDeHorarios_Horarios_idx (idHorarios),
  INDEX fk_RegistrosDeHorarios_Funcionario1_idx (Funcionario_idFuncionario),
  CONSTRAINT fk_RegistrosDeHorarios_Horarios
    FOREIGN KEY (idHorarios) REFERENCES Horarios (idHorarios)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_RegistrosDeHorarios_Funcionario1
    FOREIGN KEY (Funcionario_idFuncionario) REFERENCES Funcionario (idFuncionario)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

-- ----------------------------------------------------------------------------
-- 8. tb_pessoa_fisica (Clientes PF - RF23 a RF26)
-- ----------------------------------------------------------------------------
CREATE TABLE tb_pessoa_fisica (
  id INT NOT NULL AUTO_INCREMENT,
  nome VARCHAR(100) NOT NULL,
  data_nascimento DATE NOT NULL,
  email VARCHAR(150) NOT NULL,
  cpf VARCHAR(11) NOT NULL,
  Usuario_idUsuario INT NOT NULL,
  PRIMARY KEY (id),
  UNIQUE INDEX uq_pf_cpf (cpf),
  INDEX fk_tb_pessoa_fisica_Usuario1_idx (Usuario_idUsuario),
  CONSTRAINT fk_tb_pessoa_fisica_Usuario1
    FOREIGN KEY (Usuario_idUsuario) REFERENCES Usuario (idUsuario)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

-- ----------------------------------------------------------------------------
-- 9. tb_pessoa_juridica (Clientes PJ e Cooperativas/Terceiros PJ - RF27 a RF30)
-- ----------------------------------------------------------------------------
CREATE TABLE tb_pessoa_juridica (
  id INT NOT NULL AUTO_INCREMENT,
  nome VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL,
  cnpj VARCHAR(14) NOT NULL,
  Usuario_idUsuario INT NOT NULL,
  PRIMARY KEY (id),
  UNIQUE INDEX uq_pj_cnpj (cnpj),
  INDEX fk_tb_pessoa_juridica_Usuario1_idx (Usuario_idUsuario),
  CONSTRAINT fk_tb_pessoa_juridica_Usuario1
    FOREIGN KEY (Usuario_idUsuario) REFERENCES Usuario (idUsuario)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

-- ----------------------------------------------------------------------------
-- 10. material (Materiais Recicláveis - RF31 a RF34)
-- ----------------------------------------------------------------------------
CREATE TABLE material (
  id_material INT NOT NULL AUTO_INCREMENT,
  tipo VARCHAR(100) NOT NULL,
  peso_kg DECIMAL(10,3) NOT NULL,
  status ENUM('BRUTO_RECEBIDO', 'TRIADO', 'TRATADO', 'VENDIDO') NOT NULL DEFAULT 'BRUTO_RECEBIDO',
  PRIMARY KEY (id_material)
) ENGINE=InnoDB;

-- ----------------------------------------------------------------------------
-- 11. ordem_servico (Ordens de Serviço - RF35 a RF39)
-- Ajustes sugeridos sobre o .mwb para atender integralmente RF35-RF39:
--   - Inclusão de 'LOCACAO_CACAMBA' no ENUM tipo (RF36, exclusivo para PJ)
--   - Inclusão de Usuario_idUsuario (FK para o cliente PF/PJ ou terceiro solicitante)
--   - Campos opcionais de endereço de entrega, qtd_cacambas, prazo_dias e observacoes
-- ----------------------------------------------------------------------------
CREATE TABLE ordem_servico (
  id_os INT NOT NULL AUTO_INCREMENT,
  data_abertura DATE NOT NULL,
  data_conclusao DATE NULL,
  tipo ENUM('COLETA_CLIENTE', 'LOCACAO_CACAMBA', 'RECEBIMENTO_TERCEIRO', 'VENDA_MATERIAL') NOT NULL,
  status ENUM('ABERTA', 'EM_ANDAMENTO', 'CONCLUIDA', 'CANCELADA') NOT NULL DEFAULT 'ABERTA',
  Funcionario_idFuncionario INT NOT NULL,
  Usuario_idUsuario INT NULL,
  Endereco_idEndereco INT NULL,
  qtd_cacambas INT NULL,
  prazo_locacao_dias INT NULL,
  observacoes TEXT NULL,
  justificativa_cancelamento TEXT NULL,
  PRIMARY KEY (id_os),
  INDEX fk_ordem_servico_Funcionario1_idx (Funcionario_idFuncionario),
  INDEX fk_ordem_servico_Usuario_idx (Usuario_idUsuario),
  INDEX fk_ordem_servico_Endereco_idx (Endereco_idEndereco),
  CONSTRAINT fk_ordem_servico_Funcionario1
    FOREIGN KEY (Funcionario_idFuncionario) REFERENCES Funcionario (idFuncionario)
    ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT fk_ordem_servico_Usuario
    FOREIGN KEY (Usuario_idUsuario) REFERENCES Usuario (idUsuario)
    ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT fk_ordem_servico_Endereco
    FOREIGN KEY (Endereco_idEndereco) REFERENCES Endereco (idEndereco)
    ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB;

-- ----------------------------------------------------------------------------
-- 12. ordem_servico_material (Tabela associativa N:N entre OS e Material)
-- Ajuste sugerido sobre o .mwb: removida coluna duplicada id_material, mantendo
-- chave primária composta limpa (ordem_servico_id_os, material_id_material).
-- ----------------------------------------------------------------------------
CREATE TABLE ordem_servico_material (
  ordem_servico_id_os INT NOT NULL,
  material_id_material INT NOT NULL,
  peso_efetivo_kg DECIMAL(10,3) NULL,
  PRIMARY KEY (ordem_servico_id_os, material_id_material),
  INDEX fk_osm_material_idx (material_id_material),
  CONSTRAINT fk_ordem_servico_material_ordem_servico1
    FOREIGN KEY (ordem_servico_id_os) REFERENCES ordem_servico (id_os)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_ordem_servico_material_material1
    FOREIGN KEY (material_id_material) REFERENCES material (id_material)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

-- ============================================================================
-- DADOS INICIAIS DE EXEMPLO (Garanhuns / Agreste Pernambucano)
-- ============================================================================

INSERT INTO Cargo (nomeCargo, valorSalario, descricao, nivelPermissao) VALUES
  ('Motorista Coletor', 2450.00, 'Responsável pelas rotas de coleta de recicláveis e entrega/retirada de caçambas.', 'OPERACIONAL'),
  ('Operador de Triagem', 1850.00, 'Responsável pela separação, pesagem e classificação dos materiais recebidos.', 'OPERACIONAL'),
  ('Coordenador Operacional', 3600.00, 'Gerencia ordens de serviço, equipe de campo, atendimento a clientes e vendas.', 'SUPERIOR');

INSERT INTO Usuario (idUsuario, tipoUsuario, login, senhaHash) VALUES
  (1, 'FUNCIONARIO', 'admin', 'demo_admin_1234'),
  (2, 'FUNCIONARIO', 'operador', 'demo_operador_1234'),
  (3, 'FUNCIONARIO', 'carlos.coleta', 'demo_1234'),
  (4, 'CLIENTE_PF', NULL, NULL),
  (5, 'CLIENTE_PF', NULL, NULL),
  (6, 'CLIENTE_PJ', NULL, NULL),
  (7, 'CLIENTE_PJ', NULL, NULL),
  (8, 'TERCEIRO', NULL, NULL);

INSERT INTO Funcionario (nomeCompleto, cpf, matricula, email, nivelPermissao, Usuario_idUsuario, Cargo_idCargo) VALUES
  ('Raniel Honorato da Silva', '11122233344', 'REC-001', 'raniel@reciclagreste.com.br', 'HERDAR_CARGO', 1, 3),
  ('Vinicius da Silva Tavares', '22233344455', 'REC-002', 'vinicius@reciclagreste.com.br', 'HERDAR_CARGO', 2, 2),
  ('Carlos Eduardo Bezerra', '33344455566', 'REC-003', 'carlos@reciclagreste.com.br', 'HERDAR_CARGO', 3, 1);

INSERT INTO tb_pessoa_fisica (nome, data_nascimento, email, cpf, Usuario_idUsuario) VALUES
  ('Maria Aparecida Ferreira', '1986-04-12', 'maria.ferreira@email.com', '44455566677', 4),
  ('José Severino da Costa', '1979-09-25', 'jose.costa@email.com', '55566677788', 5),
  ('Antônio Marcos (Coletor Autônomo)', '1983-02-18', 'antonio.coletor@email.com', '66677788899', 8);

INSERT INTO tb_pessoa_juridica (nome, email, cnpj, Usuario_idUsuario) VALUES
  ('Supermercado Agreste Central Ltda', 'logistica@agrestecentral.com.br', '12345678000190', 6),
  ('Construtora Serra Verde S/A', 'obras@serraverde.com.br', '98765432000155', 7);

INSERT INTO Endereco (logradouro, numero, complemento, bairro, cidade, estado, cep, latitude, longitude, Usuario_idUsuario) VALUES
  ('Av. Santo Antônio', '410', 'Sala 02', 'Centro', 'Garanhuns', 'PE', '55293000', -8.890740, -36.496610, 1),
  ('Rua Dr. José Mariano', '128', 'Casa', 'Heliópolis', 'Garanhuns', 'PE', '55295480', -8.886120, -36.489450, 2),
  ('Rua dos Operários', '88', NULL, 'Boa Vista', 'Garanhuns', 'PE', '55292110', -8.898430, -36.493280, 3),
  ('Rua Dom José Adelino Dantas', '215', 'Apto 102', 'Heliópolis', 'Garanhuns', 'PE', '55296010', -8.884890, -36.486720, 4),
  ('Rua São Miguel', '74', 'Casa B', 'Boa Vista', 'Garanhuns', 'PE', '55292320', -8.896950, -36.491140, 5),
  ('Av. Rui Barbosa', '950', 'Depósito Lateral', 'Heliópolis', 'Garanhuns', 'PE', '55296300', -8.887940, -36.487910, 6),
  ('Rodovia BR-423', 'Km 95', 'Galpão 04', 'Magano', 'Garanhuns', 'PE', '55294000', -8.894210, -36.512340, 7),
  ('Rua Manoel Clemente', '52', 'Ponto de Apoio', 'Aluísio Pinto', 'Garanhuns', 'PE', '55292550', -8.902150, -36.486530, 8);

INSERT INTO Telefone (numeroTelefone, Usuario_idUsuario) VALUES
  ('87991011001', 1),
  ('87991022002', 2),
  ('87991033003', 3),
  ('87998114422', 4),
  ('87998225533', 5),
  ('8737614000', 6),
  ('8737628899', 7),
  ('87999447711', 8);

INSERT INTO Horarios (entrada, saidaAlmoco, voltaAlmoco, saida) VALUES
  ('07:30', '12:00', '13:30', '17:30'),
  ('08:00', '12:00', '13:00', '17:00');

INSERT INTO RegistrosDeHorarios (idHorarios, data, Funcionario_idFuncionario) VALUES
  (1, CURDATE(), 1),
  (2, CURDATE(), 2),
  (1, CURDATE(), 3);

INSERT INTO material (tipo, peso_kg, status) VALUES
  ('Plástico PET Transparente', 145.500, 'TRIADO'),
  ('Papelão Ondulado Prensado', 380.000, 'TRATADO'),
  ('Latas de Alumínio', 62.750, 'VENDIDO'),
  ('Vidro Misto (Garrafas)', 95.200, 'BRUTO_RECEBIDO'),
  ('Sucata Metálica Ferrosa', 210.000, 'TRIADO');

INSERT INTO ordem_servico (data_abertura, data_conclusao, tipo, status, Funcionario_idFuncionario, Usuario_idUsuario, Endereco_idEndereco, qtd_cacambas, prazo_locacao_dias, observacoes) VALUES
  (CURDATE(), NULL, 'COLETA_CLIENTE', 'ABERTA', 3, 4, 4, NULL, NULL, 'Coleta residencial agendada para período da manhã.'),
  (CURDATE(), NULL, 'LOCACAO_CACAMBA', 'EM_ANDAMENTO', 3, 7, 7, 2, 15, 'Caçambas 5m³ para obra na BR-423.'),
  (CURDATE(), CURDATE(), 'RECEBIMENTO_TERCEIRO', 'CONCLUIDA', 2, 8, 8, NULL, NULL, 'Recebimento de lote trazido por coletor parceiro.'),
  (CURDATE(), CURDATE(), 'VENDA_MATERIAL', 'CONCLUIDA', 1, 6, 6, NULL, NULL, 'Venda de alumínio reciclado lote #03.');

INSERT INTO ordem_servico_material (ordem_servico_id_os, material_id_material, peso_efetivo_kg) VALUES
  (1, 4, 95.200),
  (3, 1, 145.500),
  (4, 3, 62.750);

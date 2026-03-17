CREATE TABLE IF NOT EXISTS clientes (
  id SERIAL PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  email VARCHAR(150) UNIQUE NOT NULL,
  telefone VARCHAR(20),
  senha VARCHAR(255) NOT NULL,
  role VARCHAR(10) DEFAULT 'cliente',
  criado_em TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS servicos (
  id SERIAL PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  descricao TEXT,
  preco NUMERIC(10,2) NOT NULL,
  duracao_min INT NOT NULL
);

CREATE TABLE IF NOT EXISTS agendamentos (
  id SERIAL PRIMARY KEY,
  cliente_id INT REFERENCES clientes(id) ON DELETE CASCADE,
  servico_id INT REFERENCES servicos(id),
  veiculo_modelo VARCHAR(100),
  veiculo_placa VARCHAR(20),
  data_hora TIMESTAMP NOT NULL,
  status VARCHAR(30) DEFAULT 'aguardando',
  observacoes TEXT,
  criado_em TIMESTAMP DEFAULT NOW()
);

INSERT INTO servicos (nome, descricao, preco, duracao_min) VALUES
('Lavagem Detalhada Pato', 'Lavagem externa e interna com foco nos mínimos detalhes e cantos de porta.', 120.00, 90),
('Polimento Comercial', 'Remoção de riscos leves e devolução do brilho original da pintura.', 350.00, 240),
('Vitrificação de Pintura', 'Proteção cerâmica com durabilidade de até 3 anos e brilho extremo.', 1200.00, 480),
('Higienização Interna', 'Limpeza profunda de bancos, carpetes e teto com extração de sujeira e odores.', 250.00, 180),
('Limpeza Técnica de Motor', 'Limpeza segura com pincéis e produtos específicos, finalizada com verniz de motor.', 150.00, 60)
ON CONFLICT DO NOTHING;

-- Admin padrão (senha: admin123)
INSERT INTO clientes (nome, email, telefone, senha, role) VALUES
  ('Administrador', 'admin@lavajato.com', '(00) 00000-0000',
   '$2b$10$bFmckzeVUbjBJf7uhkkYCekuHcXNxZ3/jo9kzl3Cwj6GOFiQPVJTq', 'admin')
ON CONFLICT DO NOTHING;

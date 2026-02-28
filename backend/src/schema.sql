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
  ('Lavagem Simples', 'Lavagem externa completa', 30.00, 30),
  ('Lavagem Completa', 'Lavagem externa + interna', 60.00, 60),
  ('Polimento', 'Polimento da pintura do veículo', 120.00, 120),
  ('Higienização Interna', 'Limpeza e higienização do interior', 90.00, 90),
  ('Lavagem + Cera', 'Lavagem completa com aplicação de cera', 80.00, 75)
ON CONFLICT DO NOTHING;

-- Admin padrão (senha: admin123)
INSERT INTO clientes (nome, email, telefone, senha, role) VALUES
  ('Administrador', 'admin@lavajato.com', '(00) 00000-0000',
   '$2b$10$bFmckzeVUbjBJf7uhkkYCekuHcXNxZ3/jo9kzl3Cwj6GOFiQPVJTq', 'admin')
ON CONFLICT DO NOTHING;

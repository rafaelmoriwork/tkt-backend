-- Usuários de teste. Senha de todos: senha1234
-- status_id: 1 = Ativo, 2 = Inativo (registros criados pela migration)
INSERT IGNORE INTO usuarios (id, nome, email, senha, status_id) VALUES
  (1, 'Administrador', 'admin@tkt.com', '$2b$10$BapNeOomDvB9.Ep9M6vkxOioJQvPmrwlZN4P5EKAku6a/pUcke4mW', 1),
  (2, 'Maria Silva', 'maria@tkt.com', '$2b$10$BapNeOomDvB9.Ep9M6vkxOioJQvPmrwlZN4P5EKAku6a/pUcke4mW', 1),
  (3, 'João Souza', 'joao@tkt.com', '$2b$10$BapNeOomDvB9.Ep9M6vkxOioJQvPmrwlZN4P5EKAku6a/pUcke4mW', 1),
  (4, 'Ana Lima', 'ana@tkt.com', '$2b$10$BapNeOomDvB9.Ep9M6vkxOioJQvPmrwlZN4P5EKAku6a/pUcke4mW', 2);

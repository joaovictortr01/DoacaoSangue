-- Cadastro dos locais de coleta

INSERT INTO public.locais_coletas
    (nome, endereco, telefone, ativo)
VALUES
    ('Local de Coleta Central', 'Rua Exemplo, 100', NULL, TRUE),
    ('Local de Coleta Regional', 'Avenida Exemplo, 200', NULL, TRUE);

-- Cadastro das campanhas

INSERT INTO public.campanhas
    (id_local_coleta, nome, data_campanha, tipo_sanguineo, status)
VALUES
    (1, 'Doe Sangue, Doe Vida', '2026-12-10', 'Todos', 'Ativa'),
    (2, 'Campanha Solidária', '2026-12-15', 'O+', 'Ativa'),
    (1, 'Doe Esperança', '2026-12-01', 'A+', 'Encerrada'),
    (2, 'Sangue que Salva', '2026-11-25', 'B+', 'Encerrada');
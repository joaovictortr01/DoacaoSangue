ALTER TABLE public.doacoes
ADD COLUMN id_agendamento BIGINT
UNIQUE REFERENCES public.agendamentos(id_agendamento);

CREATE OR REPLACE FUNCTION public.concluir_agendamento(
    p_id_agendamento BIGINT,
    p_volume INTEGER
)
RETURNS VOID
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = ''
AS $$
DECLARE
    agendamento public.agendamentos%ROWTYPE;
BEGIN
    IF NOT public.eh_administrador() THEN
        RAISE EXCEPTION 'Acesso não autorizado.';
    END IF;

    IF p_volume IS NULL OR p_volume <= 0 THEN
        RAISE EXCEPTION 'Informe um volume válido.';
    END IF;

    SELECT *
    INTO agendamento
    FROM public.agendamentos
    WHERE id_agendamento = p_id_agendamento
    FOR UPDATE;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'Agendamento não encontrado.';
    END IF;

    IF agendamento.status <> 'Confirmado' THEN
        RAISE EXCEPTION 'O agendamento precisa estar confirmado.';
    END IF;

    INSERT INTO public.doacoes (
        id_agendamento,
        id_campanha,
        user_id,
        data_doacao,
        volume,
        status
    )
    VALUES (
        agendamento.id_agendamento,
        agendamento.id_campanha,
        agendamento.user_id,
        (NOW() AT TIME ZONE 'America/Sao_Paulo')::DATE,
        p_volume,
        'Realizada'
    );

    UPDATE public.agendamentos
    SET status = 'Concluído'
    WHERE id_agendamento = p_id_agendamento;
END;
$$;

REVOKE EXECUTE ON FUNCTION
public.concluir_agendamento(BIGINT, INTEGER)
FROM PUBLIC, anon;

GRANT EXECUTE ON FUNCTION
public.concluir_agendamento(BIGINT, INTEGER)
TO authenticated;
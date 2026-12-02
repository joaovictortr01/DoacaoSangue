-- Função para criar automaticamente o perfil

CREATE OR REPLACE FUNCTION public.criar_perfil()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
    INSERT INTO public.perfis (user_id, nome, perfil)
    VALUES (
        NEW.id,
        COALESCE(NEW.raw_user_meta_data ->> 'nome', NEW.email),
        'Usuário comum'
    );

    RETURN NEW;
END;
$$;

-- Trigger de cadastro de usuários

CREATE TRIGGER ao_cadastrar_usuario
AFTER INSERT ON auth.users
FOR EACH ROW
EXECUTE FUNCTION public.criar_perfil();

-- Permitir que o usuário consulte seu perfil

CREATE POLICY "Consultar proprio perfil"
ON public.perfis
FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

-- Função para verificar administradores

CREATE OR REPLACE FUNCTION public.eh_administrador()
RETURNS BOOLEAN
LANGUAGE sql
SECURITY DEFINER
SET search_path = ''
AS $$
    SELECT EXISTS (
        SELECT 1
        FROM public.perfis
        WHERE user_id = auth.uid()
        AND perfil = 'Administrador'
    );
$$;

REVOKE EXECUTE ON FUNCTION public.eh_administrador()
FROM PUBLIC, anon;

GRANT EXECUTE ON FUNCTION public.eh_administrador()
TO authenticated;

-- Administrador gerencia campanhas

CREATE POLICY "Administrador gerencia campanhas"
ON public.campanhas
FOR ALL
TO authenticated
USING (public.eh_administrador())
WITH CHECK (public.eh_administrador());

-- Administrador gerencia locais de coleta

CREATE POLICY "Administrador gerencia locais"
ON public.locais_coletas
FOR ALL
TO authenticated
USING (public.eh_administrador())
WITH CHECK (public.eh_administrador());

-- Administrador gerencia doações

CREATE POLICY "Administrador gerencia doacoes"
ON public.doacoes
FOR ALL
TO authenticated
USING (public.eh_administrador())
WITH CHECK (public.eh_administrador());

-- Usuário consulta suas próprias doações

CREATE POLICY "Usuario consulta proprias doacoes"
ON public.doacoes
FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

-- Usuário consulta seus próprios agendamentos

CREATE POLICY "Usuario consulta proprios agendamentos"
ON public.agendamentos
FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

-- Usuário realiza agendamentos

CREATE POLICY "Usuario realiza agendamentos"
ON public.agendamentos
FOR INSERT
TO authenticated
WITH CHECK (
    auth.uid() = user_id
    AND status = 'Pendente'
    AND NOT public.eh_administrador()
);

-- Administrador consulta agendamentos

CREATE POLICY "Administrador consulta agendamentos"
ON public.agendamentos
FOR SELECT
TO authenticated
USING (public.eh_administrador());

-- Administrador consulta perfis

CREATE POLICY "Administrador consulta perfis"
ON public.perfis
FOR SELECT
TO authenticated
USING (public.eh_administrador());


CREATE POLICY "Administrador atualiza agendamentos"
ON public.agendamentos
FOR UPDATE
TO authenticated
USING (public.eh_administrador())
WITH CHECK (public.eh_administrador());

CREATE POLICY "Usuario agenda campanha ativa"
ON public.agendamentos
AS RESTRICTIVE
FOR INSERT
TO authenticated
WITH CHECK (
    EXISTS (
        SELECT 1
        FROM public.campanhas
        WHERE campanhas.id_campanha = agendamentos.id_campanha
        AND campanhas.status = 'Ativa'
        AND campanhas.data_campanha = agendamentos.data_agendamento
    )
);
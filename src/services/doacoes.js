import supabase from './supabase'

export async function buscarDoacoes(userId) {
  let consulta = supabase
    .from('doacoes')
    .select('*, campanhas(nome)')
    .order('id_doacao')

  if (userId) {
    consulta = consulta.eq('user_id', userId)
  }

  const { data, error } = await consulta

  if (error) {
    throw error
  }

  return data
}

export async function cadastrarDoacao(doacao) {
  const { data, error } = await supabase
    .from('doacoes')
    .insert(doacao)
    .select()
    .single()

  if (error) {
    throw error
  }

  return data
}

export async function editarDoacao(id, doacao) {
  const { data, error } = await supabase
    .from('doacoes')
    .update(doacao)
    .eq('id_doacao', id)
    .select()
    .single()

  if (error) {
    throw error
  }

  return data
}

export async function excluirDoacao(id) {
  const { data, error } = await supabase
    .from('doacoes')
    .delete()
    .eq('id_doacao', id)
    .select()
    .single()

  if (error) {
    throw error
  }

  return data
}

export async function buscarUsuarios() {
  const { data, error } = await supabase
    .from('perfis')
    .select('user_id, nome')
    .eq('perfil', 'Usuário comum')
    .order('nome')

  if (error) {
    throw error
  }

  return data
}
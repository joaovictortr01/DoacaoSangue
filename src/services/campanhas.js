import supabase from './supabase'

export async function buscarCampanhas() {
  const { data, error } = await supabase
    .from('campanhas')
    .select('*, locais_coletas(nome)')
    .order('id_campanha')

  if (error) {
    throw error
  }

  return data
}

export async function cadastrarCampanha(campanha) {
  const { data, error } = await supabase
    .from('campanhas')
    .insert(campanha)
    .select()
    .single()

  if (error) {
    throw error
  }

  return data
}

export async function editarCampanha(id, campanha) {
  const { data, error } = await supabase
    .from('campanhas')
    .update(campanha)
    .eq('id_campanha', id)
    .select()
    .single()

  if (error) {
    throw error
  }

  return data
}

export async function excluirCampanha(id) {
  const { data, error } = await supabase
    .from('campanhas')
    .delete()
    .eq('id_campanha', id)
    .select()
    .single()

  if (error) {
    throw error
  }

  return data
}
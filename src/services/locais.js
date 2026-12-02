import supabase from './supabase'

export async function buscarLocais() {
  const { data, error } = await supabase
    .from('locais_coletas')
    .select('*')
    .order('nome')

  if (error) {
    throw error
  }

  return data
}
import supabase from './supabase'

export async function buscarAgendamentos(userId) {
  let consulta = supabase
    .from('agendamentos')
    .select('*, campanhas(nome)')
    .order('id_agendamento')

  if (userId) {
    consulta = consulta.eq('user_id', userId)
  }

  const { data, error } = await consulta

  if (error) {
    throw error
  }

  return data
}

export async function cadastrarAgendamento(agendamento) {
  const { data, error } = await supabase
    .from('agendamentos')
    .insert(agendamento)
    .select()
    .single()

  if (error) {
    throw error
  }

  return data
}

export async function atualizarAgendamento(id, status) {
  const { data, error } = await supabase
    .from('agendamentos')
    .update({ status: status })
    .eq('id_agendamento', id)
    .select()
    .single()

  if (error) {
    throw error
  }

  return data
}

export async function concluirAgendamento(id, volume) {
  const { error } = await supabase.rpc(
    'concluir_agendamento',
    {
      p_id_agendamento: id,
      p_volume: Number(volume)
    }
  )

  if (error) {
    throw error
  }
}
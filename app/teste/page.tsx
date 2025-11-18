'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'

export default function Teste() {
  const [users, setUsers] = useState<any[]>([])

  useEffect(() => {
    async function fetchUsers() {
        const { data, error } = await supabase.from('users').select('*')
        console.log('Data:', data)
        console.log('Erro:', error)
        if (!error) setUsers(data)
    }
    fetchUsers()
  }, [])

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Usuários cadastrados:</h1>
      <ul className="space-y-2">
        {users.map((u) => (
          <li key={u.id} className="border p-2 rounded">
            {u.nome} ({u.email})
          </li>
        ))}
      </ul>
    </div>
  )
}

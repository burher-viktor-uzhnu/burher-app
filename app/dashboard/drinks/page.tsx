'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function DrinksPage() {
  const [drinks, setDrinks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  async function fetchDrinks() {
    try {
      setLoading(true)
      const response = await fetch('/api/drinks')
      if (!response.ok) throw new Error('Помилка завантаження')
      const data = await response.json()
      setDrinks(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchDrinks() }, [])

  async function handleDelete(id) {
    if (!confirm('Видалити цей напій?')) return
    try {
      const response = await fetch(`/api/drinks/${id}`, { method: 'DELETE' })
      if (!response.ok) throw new Error('Помилка видалення')
      fetchDrinks()
    } catch (err) {
      alert(err.message)
    }
  }

  if (loading) return <div className="text-center py-12 text-gray-900">Завантаження...</div>
  if (error) return <div className="text-red-600 p-4">{error}</div>

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Напої ({drinks.length})</h1>
        <Link href="/dashboard/drinks/new" className="bg-amber-700 text-white px-4 py-2 rounded hover:bg-amber-800">+ Додати напій</Link>
      </div>
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full text-gray-900">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-medium">Назва</th>
              <th className="px-6 py-3 text-left text-sm font-medium">Категорія</th>
              <th className="px-6 py-3 text-left text-sm font-medium">Ціна</th>
              <th className="px-6 py-3 text-left text-sm font-medium">Наявність</th>
              <th className="px-6 py-3 text-left text-sm font-medium">Дії</th>
            </tr>
          </thead>
          <tbody>
            {drinks.map(drink => (
              <tr key={drink.id} className="border-t hover:bg-gray-50">
                <td className="px-6 py-4"><Link href={`/dashboard/drinks/${drink.id}`} className="text-blue-600 hover:underline">{drink.emoji} {drink.name}</Link></td>
                <td className="px-6 py-4 text-gray-600">{drink.category}</td>
                <td className="px-6 py-4 text-gray-600">{drink.price} грн</td>
                <td className="px-6 py-4"><span className={`px-2 py-1 rounded text-sm ${drink.available ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>{drink.available ? 'В наявності' : 'Немає'}</span></td>
                <td className="px-6 py-4"><button onClick={() => handleDelete(drink.id)} className="text-red-600 hover:text-red-800">Видалити</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
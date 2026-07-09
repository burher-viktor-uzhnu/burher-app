import { NextResponse } from 'next/server'
import { drinks, addDrink } from '@/lib/drinks'

export async function GET(request) {
  const { searchParams } = new URL(request.url)
  const category = searchParams.get('category')
  const search = searchParams.get('search')

  let result = [...drinks]

  if (category && category !== 'Всі') {
    result = result.filter(drink => drink.category === category)
  }
  if (search) {
    result = result.filter(drink => drink.name.toLowerCase().includes(search.toLowerCase()))
  }

  return NextResponse.json(result)
}

export async function POST(request) {
  try {
    const body = await request.json()
    if (!body.name || !body.category || !body.price) {
      return NextResponse.json({ error: 'Поля name, category та price є обов\'язковими' }, { status: 400 })
    }
    if (typeof body.price !== 'number' || body.price <= 0) {
      return NextResponse.json({ error: 'Ціна має бути додатнім числом' }, { status: 400 })
    }
    const newDrink = addDrink(body)
    return NextResponse.json(newDrink, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: 'Невалідний JSON' }, { status: 400 })
  }
}
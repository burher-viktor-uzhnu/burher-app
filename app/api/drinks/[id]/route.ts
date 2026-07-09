import { NextResponse } from 'next/server'
import { getDrinkById, updateDrink, deleteDrink } from '@/lib/drinks'

export async function GET(request, { params }) {
  const { id } = await params
  const drink = getDrinkById(id)
  if (!drink) return NextResponse.json({ error: 'Напій не знайдено' }, { status: 404 })
  return NextResponse.json(drink)
}

export async function PUT(request, { params }) {
  const { id } = await params
  try {
    const body = await request.json()
    if (!body.name || !body.category || !body.price) {
      return NextResponse.json({ error: 'Поля name, category та price є обов\'язковими' }, { status: 400 })
    }
    const updated = updateDrink(id, body)
    if (!updated) return NextResponse.json({ error: 'Напій не знайдено' }, { status: 404 })
    return NextResponse.json(updated)
  } catch (error) {
    return NextResponse.json({ error: 'Невалідний JSON' }, { status: 400 })
  }
}

export async function DELETE(request, { params }) {
  const { id } = await params
  const deleted = deleteDrink(id)
  if (!deleted) return NextResponse.json({ error: 'Напій не знайдено' }, { status: 404 })
  return NextResponse.json({ message: `Напій "${deleted.name}" видалено`, deleted })
}
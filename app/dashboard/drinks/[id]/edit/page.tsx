"use client";
import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import DrinkForm from "@/components/DrinkForm";

interface Props {
  params: Promise<{ id: string }>;
}

export default function EditDrinkPage({ params }: Props) {
  const { id } = use(params);
  const router = useRouter();
  const [drink, setDrink] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetch(`/api/drinks/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error('Позицію не знайдено');
        return res.json();
      })
      .then((data) => {
        setDrink(data);
        setLoading(false);
      })
      .catch((err) => {
        setLoadError(err.message);
        setLoading(false);
      });
  }, [id]);

  const handleSubmit = async (formData: any) => {
    setSubmitError(null);
    setIsSubmitting(true);
    try {
      const response = await fetch(`/api/drinks/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.errors?.join(', ') || data.error || 'Помилка оновлення');
      }
      router.push(`/dashboard/drinks/${id}`);
      router.refresh();
    } catch (err: any) {
      setSubmitError(err.message);
      setIsSubmitting(false);
    }
  };

  if (loading) return <div className="py-12 text-center text-gray-400 animate-pulse font-bold">Завантаження форми редагування...</div>;
  if (loadError) return <div className="text-center py-12 font-bold text-red-500">{loadError}</div>;

  return (
    <div>
      <Link href={`/dashboard/drinks/${id}`} className="text-orange-500 font-bold hover:underline mb-4 inline-block">&larr; Скасувати та повернутися</Link>
      <h1 className="text-3xl font-black text-white mb-6">Редагувати: {drink?.name}</h1>
      <DrinkForm initialData={drink} onSubmit={handleSubmit} submitLabel="Зберегти зміни" isSubmitting={isSubmitting} error={submitError} />
    </div>
  );
}
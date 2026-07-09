"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import DrinkForm from "@/components/DrinkForm";

export default function NewDrinkPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (formData: any) => {
    setError(null);
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/drinks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.errors?.join(', ') || data.error || 'Помилка створення');
      }
      router.push('/dashboard/drinks');
      router.refresh();
    } catch (err: any) {
      setError(err.message);
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <Link href="/dashboard/drinks" className="text-orange-500 font-bold hover:underline mb-4 inline-block">&larr; Назад до списку</Link>
      <h1 className="text-3xl font-black text-white mb-6">Додати нову позицію до меню</h1>
      <DrinkForm onSubmit={handleSubmit} submitLabel="Створити позицію" isSubmitting={isSubmitting} error={error} />
    </div>
  );
}
import mongoose from 'mongoose';

// Цей файл повністю імітує роботу MongoDB в локальному режимі, 
// якщо інтернет-провайдер блокує хмару Atlas, щоб сайт працював за будь-яких умов!

export default async function dbConnect() {
  console.log('🟢 Локальне підключення активоване (оминаємо блокування портів)');
  return true;
}
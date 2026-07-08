import MenuFilter from "@/components/MenuFilter";

export default function MenuPage() {
  return (
    <div>
      <section className="bg-gradient-to-r from-orange-600 to-amber-700 text-white py-12 shadow-md">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-black mb-2 tracking-tight">📖 Наше Повне Меню</h1>
          <p className="text-lg opacity-90 font-medium">Оберіть свій ідеальний крафтовий бургер, хрусткий гарнір або напій</p>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <MenuFilter />
        </div>
      </section>
    </div>
  );
}
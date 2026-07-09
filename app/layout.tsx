export const metadata = {
  title: {
    default: "Кав'ярня «Кофеїн»",
    template: "%s | Кофеїн",
  },
  description: "Найкраща кава у місті.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="uk">
      <body>{children}</body>
    </html>
  );
}
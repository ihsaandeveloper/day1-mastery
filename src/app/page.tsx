export const  runtime = 'edge';
export default function Home() {
 const now = new Date().toLocaleDateString("en-PK", {
    weekday: "long", year: "numeric", month: "long", day: "numeric"
  });
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6">
      <h1 className="text-4xl font-bold text-gray-800 mb-2">Day 1: Foundation Set 🚀</h1>
      <p className="text-lg text-gray-600 mb-6">📅 Today: {now}</p>
      <div className="bg-white p-4 rounded-xl shadow-md border border-gray-200">
        <p className="text-sm text-gray-500">Next.js 14 + TypeScript + Tailwind + Edge Ready</p>
      </div>
    </main>
  );
}
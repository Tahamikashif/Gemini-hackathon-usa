// Simple test to verify Tailwind is working
export default function TestPage() {
  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded-xl shadow-lg text-center max-w-md">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">Vibe Reality Test</h1>
        <p className="text-gray-600 mb-6">If you see this page with styling, Tailwind CSS is working!</p>
        <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors">
          Test Button
        </button>
      </div>
    </div>
  );
}
export default function Spinner() {
  return (
    <div role="status" className="flex flex-col items-center gap-3 py-12">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-blue-600 dark:border-gray-700 dark:border-t-blue-400" />
      <p className="text-gray-500 dark:text-gray-400">Carregando...</p>
    </div>
  )
}

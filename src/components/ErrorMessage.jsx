import Button from './Button'

export default function ErrorMessage({ mensagem, onTentarNovamente }) {
  return (
    <div
      role="alert"
      className="rounded-xl border-l-4 border-red-500 bg-red-50 p-5 text-red-800 dark:bg-red-950/40 dark:text-red-200"
    >
      <p className="font-semibold">⚠ Não foi possível carregar os dados</p>
      <p className="mb-3 text-sm">{mensagem}</p>
      {onTentarNovamente && (
        <Button variant="danger" size="sm" onClick={onTentarNovamente}>
          Tentar novamente
        </Button>
      )}
    </div>
  )
}

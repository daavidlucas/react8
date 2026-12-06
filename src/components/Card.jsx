// Componente base reutilizável. "image" e "footer" são opcionais.
export default function Card({ title, subtitle, image, footer, className = '', children }) {
  return (
    <div
      className={
        'overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition ' +
        'hover:shadow-md dark:border-gray-700 dark:bg-gray-800 ' +
        className
      }
    >
      {image && (
        <div className="flex justify-center bg-gray-50 p-4 dark:bg-gray-700/50">{image}</div>
      )}

      <div className="p-4">
        {title && (
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{title}</h3>
        )}
        {subtitle && <p className="text-sm text-gray-500 dark:text-gray-400">{subtitle}</p>}
        {children && <div className="mt-2 text-gray-700 dark:text-gray-300">{children}</div>}
      </div>

      {footer && (
        <div className="border-t border-gray-100 bg-gray-50 px-4 py-3 dark:border-gray-700 dark:bg-gray-800/60">
          {footer}
        </div>
      )}
    </div>
  )
}

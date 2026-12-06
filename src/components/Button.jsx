const variants = {
  primary: 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-400',
  secondary:
    'bg-gray-200 text-gray-800 hover:bg-gray-300 focus:ring-gray-400 dark:bg-gray-700 dark:text-gray-100 dark:hover:bg-gray-600',
  danger: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-400',
  outline:
    'border border-blue-600 text-blue-600 hover:bg-blue-50 focus:ring-blue-400 dark:border-blue-400 dark:text-blue-400 dark:hover:bg-gray-800',
}

const sizes = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-base',
  lg: 'px-6 py-3 text-lg',
}

// Componente base reutilizável: variações visuais controladas por props.
export default function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...rest
}) {
  return (
    <button
      className={
        'inline-flex items-center justify-center rounded-lg font-medium transition ' +
        'focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-gray-900 ' +
        'disabled:cursor-not-allowed disabled:opacity-50 ' +
        `${variants[variant]} ${sizes[size]} ${className}`
      }
      {...rest}
    >
      {children}
    </button>
  )
}

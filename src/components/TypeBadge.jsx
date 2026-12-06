// Classes completas (não montadas dinamicamente) para o Tailwind detectá-las.
const coresTipo = {
  normal: 'bg-gray-400',
  fire: 'bg-orange-500',
  water: 'bg-blue-500',
  electric: 'bg-yellow-400 !text-gray-900',
  grass: 'bg-green-500',
  ice: 'bg-cyan-400 !text-gray-900',
  fighting: 'bg-red-700',
  poison: 'bg-purple-500',
  ground: 'bg-amber-600',
  flying: 'bg-sky-400 !text-gray-900',
  psychic: 'bg-pink-500',
  bug: 'bg-lime-500 !text-gray-900',
  rock: 'bg-stone-500',
  ghost: 'bg-indigo-600',
  dragon: 'bg-violet-600',
  dark: 'bg-gray-800',
  steel: 'bg-slate-400 !text-gray-900',
  fairy: 'bg-rose-400',
}

export default function TypeBadge({ tipo }) {
  return (
    <span
      className={
        'rounded-full px-3 py-0.5 text-xs font-semibold capitalize text-white ' +
        (coresTipo[tipo] ?? 'bg-gray-500')
      }
    >
      {tipo}
    </span>
  )
}

export function UmarMark({
  size,
  square = false,
}: {
  size: number;
  square?: boolean;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32">
      <rect width="32" height="32" rx={square ? 0 : 8} fill="#a83e12" />
      <path fill="#fffaf1" d="M6 7h5v10a4 4 0 0 0 8 0V7h5v10a9 9 0 0 1-18 0Z" />
      <circle cx="26" cy="24" r="2.5" fill="#ffbe69" />
    </svg>
  );
}

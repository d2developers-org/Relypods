export default function ArrowIcon({ direction = 'right', className = 'btn-arrow' }) {
  const path =
    direction === 'left'
      ? 'M16 10H4M4 10L9 5M4 10L9 15'
      : 'M4 10H16M16 10L11 5M16 10L11 15';

  return (
    <svg
      className={className}
      width="17"
      height="17"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <path
        d={path}
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

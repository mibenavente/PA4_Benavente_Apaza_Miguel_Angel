export default function AlertMessage({ clase = 'info', texto }) {
  if (!texto) return null;
  return (
    <div className={`alert alert-${clase}`} role="alert">
      {texto}
    </div>
  );
}

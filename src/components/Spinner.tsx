export default function Spinner({ label }: { label: string }) {
  return (
    <div className="loading" role="status">
      <span className="spinner" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </span>
      <span>{label}</span>
    </div>
  )
}

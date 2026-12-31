export default function TabSkeleton({ label }: { label: string }) {
  return (
    <div role="status" aria-label={label} className="deck-loading">
      <div className="deck-bar" aria-hidden><i /><i /><i /><i /></div>
      <div className="panel deck" aria-hidden>
        <div className="deck-heading"><i /></div>
        {[0, 1, 2, 3, 4, 5].map(row => (
          <div key={row} className="deck-row"><i /><i /><i /><i /></div>
        ))}
      </div>
    </div>
  );
}

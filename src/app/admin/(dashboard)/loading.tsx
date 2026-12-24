// Admin loading state: soft skeleton cards while a screen loads.
export default function AdminLoading() {
  return (
    <div aria-busy="true" aria-label="Loading" className="animate-pulse">
      <div className="h-10 w-64 rounded-2xl bg-[var(--admin-card)]" />
      <div className="mt-6 grid grid-cols-2 gap-4 xl:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-28 rounded-[24px] border border-[var(--admin-border)] bg-[var(--admin-card)]"
          />
        ))}
      </div>
      <div className="mt-4 h-72 rounded-[24px] border border-[var(--admin-border)] bg-[var(--admin-card)]" />
    </div>
  );
}

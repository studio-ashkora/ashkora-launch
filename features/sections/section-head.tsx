export function SectionHead({ id, title, body }: { id: string; title: string; body: string }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-x-12 gap-y-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end">
      <div>
        <h2 id={id} className="display h-lg max-w-[18ch]">{title}</h2>
      </div>
      <p className="lede">{body}</p>
    </div>
  );
}

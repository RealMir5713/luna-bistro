const hours = [
  ["Monday", "Closed"],
  ["Tuesday â€“ Thursday", "5:00 pm â€“ 10:00 pm"],
  ["Friday â€“ Saturday", "5:00 pm â€“ 11:00 pm"],
  ["Sunday", "4:30 pm â€“ 9:00 pm"],
];

export function Hours({ light = false }: { light?: boolean }) {
  return (
    <div className="space-y-4">
      {hours.map(([day, time]) => (
        <div key={day} className={`flex items-center justify-between gap-5 border-b pb-4 text-sm ${light ? "border-cream/10 text-cream/65" : "border-espresso/10 text-espresso/65"}`}>
          <span>{day}</span>
          <span className={`text-right font-semibold ${light ? "text-cream" : "text-espresso"}`}>{time}</span>
        </div>
      ))}
    </div>
  );
}

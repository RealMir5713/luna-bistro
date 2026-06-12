type FoodVisualProps = {
  variant?: "pasta" | "fish" | "dessert" | "salad" | "hero" | "chef";
  className?: string;
  label?: string;
};

const palettes = {
  pasta: "from-[#bc6745] via-[#e6ad66] to-[#695044]",
  fish: "from-[#53716a] via-[#aeb7a1] to-[#d2b58b]",
  dessert: "from-[#654032] via-[#b77e5d] to-[#e4c7a0]",
  salad: "from-[#435b3b] via-[#809166] to-[#d7c390]",
  hero: "from-[#2e332a] via-[#76634b] to-[#c89d62]",
  chef: "from-[#45342c] via-[#8b7464] to-[#d2b28c]",
};

export function FoodVisual({ variant = "pasta", className = "", label }: FoodVisualProps) {
  const isChef = variant === "chef";

  return (
    <div className={`relative isolate overflow-hidden bg-gradient-to-br ${palettes[variant]} ${className}`} role="img" aria-label={label ?? "Artful plated dish at Luna Bistro"}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(255,255,255,0.24),transparent_28%),linear-gradient(135deg,transparent_25%,rgba(20,12,8,0.2))]" />
      <div className="absolute -right-16 -top-20 h-56 w-56 rounded-full border border-white/20" />
      <div className="absolute -bottom-16 -left-14 h-44 w-44 rounded-full bg-black/10 blur-2xl" />
      {isChef ? (
        <>
          <div className="absolute left-1/2 top-[24%] h-24 w-24 -translate-x-1/2 rounded-full bg-[#c99d7d] shadow-xl" />
          <div className="absolute left-1/2 top-[43%] h-[62%] w-[55%] -translate-x-1/2 rounded-t-[48%] bg-[#29221f] shadow-2xl" />
          <div className="absolute left-1/2 top-[18%] h-16 w-32 -translate-x-1/2 rounded-t-[90%] bg-cream" />
        </>
      ) : (
        <>
          <div className="slow-drift absolute left-1/2 top-1/2 aspect-square w-[68%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f5ead7] shadow-[0_30px_70px_rgba(0,0,0,0.35),inset_0_0_0_14px_rgba(255,255,255,0.36)]" />
          <div className={`slow-drift absolute left-1/2 top-1/2 aspect-square w-[42%] -translate-x-1/2 -translate-y-1/2 rounded-full ${variant === "fish" ? "bg-[#c9b78f]" : variant === "salad" ? "bg-[#60764c]" : variant === "dessert" ? "bg-[#64372a]" : "bg-[#c86e42]"} shadow-lg`} />
          <div className="absolute left-[42%] top-[36%] h-4 w-4 rounded-full bg-gold shadow-[30px_20px_0_#765a38,-18px_38px_0_#b1a25e,28px_54px_0_#4c623e]" />
        </>
      )}
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/30 to-transparent" />
    </div>
  );
}

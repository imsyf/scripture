import { BookOpen, Flame, LayoutGrid } from "lucide-react";

const Menu: React.FC<{
  active?: boolean;
  Icon: React.FC<{ size: number; strokeWidth: number }>;
  label: string;
}> = ({ active, Icon, label }) => (
  <button
    className={`flex flex-col items-center gap-1.5 ${active ? "text-accent" : "text-ink/25"}`}
  >
    <Icon size={24} strokeWidth={2.5} />
    <span className="text-[9px] font-bold uppercase tracking-widest">{label}</span>
  </button>
);

export const Footer = () => (
  <footer className="fixed bottom-0 inset-x-0 bg-paper/80 backdrop-blur-md border-t border-ink/5 px-10 py-6 flex justify-between items-center z-40 rounded-t-4xl shadow-[0_-10px_40px_rgba(0,0,0,0.02)]">
    {[
      { Icon: BookOpen, active: true, label: "Learn" },
      { Icon: LayoutGrid, label: "Library" },
      { Icon: Flame, label: "Streaks" },
    ].map((props) => <Menu key={props.label} {...props} />)}
  </footer>
);

export const Header: React.FC<{ title: string; desc: string }> = ({ title, desc }) => (
    <header>
        <h2 className="text-4xl font-serif italic font-medium leading-tight mb-2">{title}</h2>
        <p className="text-ink/60 font-medium">{desc}</p>
    </header>
);

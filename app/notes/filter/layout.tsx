interface LayoutProps {
  children: React.ReactNode;
  sidebar: React.ReactNode;
}

export default function FilterLayout({ children, sidebar }: LayoutProps) {
  return (
    <section>
      <aside>{sidebar}</aside>

      <div>{children}</div>
    </section>
  );
}

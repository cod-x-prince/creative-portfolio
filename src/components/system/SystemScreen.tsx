import type { ReactNode } from "react";

type SystemScreenProps = {
  label: string;
  title: string;
  description: string;
  children?: ReactNode;
};

function SystemScreen({
  label,
  title,
  description,
  children,
}: SystemScreenProps) {
  return (
    <main className="system-screen">
      <header className="system-screen__header">
        <p className="system-screen__brand">PARMBEER</p>

        <div className="system-screen__status">
          <span aria-hidden="true" />
          {label}
        </div>
      </header>

      <section className="system-screen__content">
        <p className="section-label">{label}</p>

        <h1>{title}</h1>

        <p>{description}</p>

        {children}
      </section>

      <footer className="system-screen__footer">
        <p>Parmbeer Singh — Bangalore, India</p>
        <p>Strategic short-form content</p>
      </footer>
    </main>
  );
}

export default SystemScreen;

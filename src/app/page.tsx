import styles from "./page.module.css";

const pillars = [
  {
    title: "App Router",
    description: "Server components, nested layouts, and route handlers are ready to use.",
  },
  {
    title: "TypeScript",
    description: "Strict typing is wired in from the start for UI, APIs, and shared models.",
  },
  {
    title: "ESLint",
    description: "The base Next.js lint rules are installed so the project stays clean as it grows.",
  },
];

const steps = [
  "Edit src/app/page.tsx to shape the first GitChat workflow.",
  "Add API routes or server actions for Git provider integrations.",
  "Run the dev server and iterate against http://localhost:3000.",
];

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <section className={styles.hero}>
          <span className={styles.eyebrow}>Next.js 16 starter</span>
          <h1>GitChat turns repository context into a product surface.</h1>
          <p className={styles.lede}>
            The project is bootstrapped with the App Router, TypeScript, and ESLint so
            you can focus on the Git workflows, chat UX, and backend integrations that
            matter.
          </p>
          <div className={styles.actions}>
            <a className={styles.primary} href="#next-steps">
              Start building
            </a>
            <a
              className={styles.secondary}
              href="https://nextjs.org/docs"
              target="_blank"
              rel="noopener noreferrer"
            >
              Next.js docs
            </a>
          </div>
        </section>

        <section className={styles.panel}>
          <div className={styles.panelHeader}>
            <div>
              <p className={styles.sectionLabel}>Starter stack</p>
              <h2>What is already wired in</h2>
            </div>
            <span className={styles.status}>Ready now</span>
          </div>
          <div className={styles.grid}>
            {pillars.map((pillar) => (
              <article key={pillar.title} className={styles.card}>
                <span>{pillar.title}</span>
                <p>{pillar.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="next-steps" className={styles.steps}>
          <div>
            <p className={styles.sectionLabel}>Next moves</p>
            <h2>Start from a clean base and push toward product logic.</h2>
            <ol className={styles.stepList}>
              {steps.map((step, index) => (
                <li key={step}>
                  <span>{index + 1}</span>
                  <p>{step}</p>
                </li>
              ))}
            </ol>
          </div>

          <aside className={styles.terminal}>
            <p>Development server</p>
            <code>npm run dev</code>
            <code>Open http://localhost:3000</code>
          </aside>
        </section>
      </main>
    </div>
  );
}

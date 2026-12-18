import ContactForm from "./ContactForm";

export default function Home() {
  return (
    <main className="page">
      <section className="card">
        <h1>Get in touch</h1>
        <p className="lead">Have a question or an idea? Send us a message and we&apos;ll get back to you.</p>
        <ContactForm />
      </section>
    </main>
  );
}

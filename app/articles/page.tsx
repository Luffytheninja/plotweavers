'use client';

import { motion } from 'framer-motion';

const articles = [
  { id: 1, title: "The Art of Stillness", category: "Essay", date: "April 20, 2026", excerpt: "Reflecting on why we find meaning in the quiet moments of modern chaos." },
  { id: 2, title: "Modern Myths", category: "Essay", date: "April 15, 2026", excerpt: "Deconstructing the stories we tell today and how they shape our reality." },
  { id: 3, title: "Digital Solitude", category: "Article", date: "April 10, 2026", excerpt: "Exploring the nuances of connection in an increasingly digital world." },
  { id: 4, title: "The Writer's Ritual", category: "Blog", date: "April 05, 2026", excerpt: "A look behind the curtain at the daily habits that shape Plot Weavers." },
];

export default function Articles() {
  return (
    <main className="section-padding" style={{ marginTop: 'var(--spacing-lg)' }}>
      <div className="container">
        <header style={{ marginBottom: 'var(--spacing-lg)' }}>
          <motion.h1 
            className="section-header"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            Articles
          </motion.h1>
          <p style={{ color: 'var(--muted-color)', fontSize: '1.5rem', fontWeight: '500', marginTop: '1rem' }}>
            Thoughts, Stories, and In-Betweens.
          </p>
        </header>

        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          {articles.map((article, index) => (
            <motion.article 
              key={article.id}
              style={{ 
                padding: 'var(--spacing-md) 0', 
                borderBottom: '1px solid var(--border-color)',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.5rem'
              }}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', color: 'var(--accent-color)', letterSpacing: '0.1em' }}>{article.category}</span>
                <span style={{ fontSize: '0.8rem', color: 'var(--muted-color)' }}>{article.date}</span>
              </div>
              <a href={`/articles/${article.id}`} style={{ opacity: 1 }}>
                <h2 style={{ fontSize: '2.5rem', transition: 'color 0.3s' }}>{article.title}</h2>
              </a>
              <p style={{ color: 'var(--muted-color)', lineHeight: '1.6', maxWidth: '600px' }}>{article.excerpt}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </main>
  );
}

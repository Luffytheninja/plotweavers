'use client';

import { motion } from 'framer-motion';
import { Filter } from 'lucide-react';
import { useState } from 'react';

type Category = 'All' | 'Fiction' | 'Essay' | 'Article' | 'Short Story' | 'Writing Hub';

const works = [
  { id: 1, title: "The Weaver's Paradox", category: "Fiction" as Category, img: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=800", desc: "A serialized novel about memory and threads." },
  { id: 2, title: "The Art of Stillness", category: "Essay" as Category, img: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&q=80&w=800", desc: "On finding quiet in a loud world." },
  { id: 3, title: "Echoes of Tomorrow", category: "Short Story" as Category, img: "https://images.unsplash.com/photo-1474932430478-367dbb6832c1?auto=format&fit=crop&q=80&w=800", desc: "Trading memories in a future city." },
  { id: 4, title: "Digital Solitude", category: "Article" as Category, img: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=800", desc: "How we connect when we're alone." },
  { id: 5, title: "The Writer's Toolkit", category: "Writing Hub" as Category, img: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&q=80&w=800", desc: "Essential resources for contemporary storytellers." },
  { id: 6, title: "Modern Myths", category: "Essay" as Category, img: "https://images.unsplash.com/photo-1491841573634-28140fc7ced7?auto=format&fit=crop&q=80&w=1200", desc: "Deconstructing the stories we tell today." },
  { id: 7, title: "Creative Discipline", category: "Writing Hub" as Category, img: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&q=80&w=800", desc: "Building a ritual that sustains your creative voice." },
];

const filters: Category[] = ['All', 'Fiction', 'Essay', 'Article', 'Short Story', 'Writing Hub'];

export default function Library() {
  const [active, setActive] = useState<Category>('All');
  const filtered = active === 'All' ? works : works.filter(w => w.category === active);

  return (
    <main className="section-padding" style={{ marginTop: 'var(--spacing-lg)' }}>
      <div className="container">
        <header style={{ marginBottom: 'var(--spacing-lg)' }}>
          <motion.h1
            className="section-header"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
          >
            Library
          </motion.h1>
          <p style={{ color: 'var(--muted-color)', fontSize: '1.5rem', maxWidth: '800px', fontWeight: '500', marginTop: '1rem' }}>
            A curated collection of stories, essays, and literary experiments.
          </p>
        </header>

        <div style={{ display: 'flex', gap: '0.75rem', marginBottom: 'var(--spacing-md)', overflowX: 'auto', paddingBottom: '1rem', flexWrap: 'wrap' }}>
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActive(filter)}
              className={active === filter ? 'btn' : 'btn btn-outline'}
              style={{ padding: '0.5rem 1.2rem', fontSize: '0.7rem', whiteSpace: 'nowrap' }}
            >
              <Filter size={10} style={{ display: 'inline', marginRight: '0.3rem' }} />
              {filter}
            </button>
          ))}
        </div>

        <div className="grid grid-3">
          {filtered.map((work, index) => (
            <motion.div
              key={work.id}
              className="card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
            >
              <div className="img-wrap">
                <img src={work.img} alt={work.title} />
              </div>
              <span className="category">{work.category}</span>
              <h3>{work.title}</h3>
              <p>{work.desc}</p>
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <p style={{ color: 'var(--muted-color)', padding: '4rem 0', textAlign: 'center', fontSize: '1.2rem' }}>
            No works in this category yet.
          </p>
        )}
      </div>
    </main>
  );
}

'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="hero container">
        <motion.h1 
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.19, 1, 0.22, 1] }}
        >
          Stories That <br /> Stay With You
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          A living collection of books, essays, and imagined worlds where stories blur the line between reality and dream.
        </motion.p>
        <motion.div 
          style={{ display: 'flex', gap: '1rem' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <a href="/library" className="btn">Start Reading</a>
          <a href="/about" className="btn btn-outline">Explore the Library</a>
        </motion.div>
      </section>

      {/* Fresh Posts Section */}
      <section className="section-padding container">
        <h2 className="section-header">Fresh Posts</h2>
        
        <div className="grid grid-2">
          {/* Featured Large Card */}
          <motion.div 
            className="card grid-span-2"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="img-wrap">
              <img src="https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=1600" alt="The Book" />
            </div>
            <span className="category">The Book</span>
            <h3>The Weaver's Paradox: A New Chapter</h3>
            <p>Explore the latest entry in our flagship serialized novel. A story about identity, memory, and the threads that bind us across generations.</p>
          </motion.div>

          <motion.div 
            className="card"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="img-wrap">
              <img src="https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&q=80&w=800" alt="Essay" />
            </div>
            <span className="category">Essays</span>
            <h3>The Art of Stillness</h3>
            <p>Reflecting on why we find meaning in the quiet moments of modern chaos.</p>
          </motion.div>

          <motion.div 
            className="card"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="img-wrap">
              <img src="https://images.unsplash.com/photo-1474932430478-367dbb6832c1?auto=format&fit=crop&q=80&w=800" alt="Short Story" />
            </div>
            <span className="category">Short Stories</span>
            <h3>Echoes of Tomorrow</h3>
            <p>A short fiction piece exploring a world where memories can be traded.</p>
          </motion.div>
        </div>
      </section>

      {/* Articles Section */}
      <section className="section-padding container">
        <h2 className="section-header">Articles - Fresh News</h2>
        <div className="grid grid-3">
          {/* Bug #8 fix: Use different images for each article */}
          {[
            { id: 1, img: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=800" },
            { id: 2, img: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&q=80&w=800" },
            { id: 3, img: "https://images.unsplash.com/photo-1491841573634-28140fc7ced7?auto=format&fit=crop&q=80&w=800" }
          ].map((article, i) => (
            <motion.div 
              key={article.id}
              className="card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="img-wrap">
                <img src={article.img} alt="Article" />
              </div>
              <span className="category">Reflections</span>
              <h3>Modern Narratives</h3>
              <p>How digital storytelling is changing the way we perceive truth and fiction.</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why We Tell Stories */}
      <section className="section-padding" style={{ background: '#f9f9f9' }}>
        <div className="container">
          <div style={{ maxWidth: '900px' }}>
            <h2 style={{ fontSize: '4rem', marginBottom: '2rem' }}>Why We Tell Stories</h2>
            <p className="serif-alt" style={{ fontSize: '2rem', lineHeight: '1.2', color: '#333' }}>
              Stories are more than words on a page. They shape how we see the world, how we understand ourselves, and how we stay grounded in moments of chaos. The stories you read don’t leave you. They evolve with you.
            </p>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="section-padding container" style={{ textAlign: 'center', borderTop: '1px solid #eee' }}>
        <h2 style={{ fontSize: '3rem', marginBottom: '2rem' }}>Step Into the World</h2>
        <a href="/library" className="btn" style={{ padding: '1.5rem 4rem' }}>Explore the Library</a>
      </section>
    </main>
  );
}

'use client';

import { motion } from 'framer-motion';

export default function About() {
  return (
    <main className="section-padding" style={{ marginTop: 'var(--spacing-lg)' }}>
      <div className="container">
        <div className="grid grid-2" style={{ alignItems: 'center' }}>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="section-header">About</h1>
            <div style={{ lineHeight: '1.8', color: 'var(--muted-color)', fontSize: '1.1rem' }}>
              <p style={{ marginBottom: '1.5rem' }}>
                Plot Weavers is a creative platform dedicated to storytelling in its purest form. Built for readers who crave depth and writers who believe in the power of words, it exists as both a personal archive and a shared experience.
              </p>
              <p style={{ marginBottom: '1.5rem' }}>
                In a world of fleeting content and rapid consumption, we choose the slow path. We believe that stories are shaped with intention, and that words have the power to become worlds you can step into.
              </p>
              <p>
                Whether it's a long-form novel, a reflective essay, or a brief short story, every piece here is crafted to linger.
              </p>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
          >
            <img 
              src="https://images.unsplash.com/photo-1491841573634-28140fc7ced7?auto=format&fit=crop&q=80&w=1200" 
              alt="About Plot Weavers" 
              style={{ width: '100%', height: 'auto', border: '1px solid var(--border-color)', filter: 'sepia(30%)' }}
            />
          </motion.div>
        </div>
      </div>
    </main>
  );
}

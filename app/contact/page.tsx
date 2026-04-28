'use client';

import { motion } from 'framer-motion';

export default function Contact() {
  return (
    <main className="section-padding" style={{ marginTop: 'var(--spacing-lg)' }}>
      <div className="container" style={{ maxWidth: '600px', textAlign: 'center' }}>
        <motion.h1 
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Subscribe
        </motion.h1>
        <p style={{ color: 'var(--muted-color)', marginBottom: 'var(--spacing-lg)', fontSize: '1.2rem' }}>
          Get updates on new chapters, stories, and releases.
        </p>

        <motion.form 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
          onSubmit={(e) => e.preventDefault()}
        >
          <input 
            type="email" 
            placeholder="Your Email Address" 
            required
          />
          <button className="btn" style={{ padding: '1.5rem' }}>
            Subscribe / Join the List
          </button>
        </motion.form>

        <div style={{ marginTop: 'var(--spacing-lg)', paddingTop: 'var(--spacing-md)', borderTop: '1px solid var(--border-color)' }}>
          <p style={{ color: 'var(--muted-color)', fontSize: '0.9rem' }}>
            For inquiries or collaborations, reach out at <a href="mailto:hello@plotweavers.com" style={{ color: 'var(--accent-color)' }}>hello@plotweavers.com</a>
          </p>
        </div>
      </div>
    </main>
  );
}

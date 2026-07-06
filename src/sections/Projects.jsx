import React from 'react';
import { motion } from 'framer-motion';
import { FiExternalLink, FiGithub } from 'react-icons/fi';

const projects = [
  {
    title: 'E-Commerce Nexus Dashboard',
    desc: 'An AI-powered dashboard offering metrics ingestion, sales forecasting, real-time user activity maps, and inventory logistics insights.',
    tech: ['React.js', 'Next.js', 'Framer Motion', 'Tailwind', 'GraphQL'],
    demo: 'https://example.com',
    github: 'https://github.com',
    gradient: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
    codeSnippet: 'const insights = analyze(sales);'
  },
  {
    title: 'Cryptoverse Analytics Hub',
    desc: 'Real-time cryptocurrency charting, token alerts, transaction metrics, and AI market sentiment aggregation.',
    tech: ['TypeScript', 'React', 'Recharts', 'Node.js', 'Redis'],
    demo: 'https://example.com',
    github: 'https://github.com',
    gradient: 'linear-gradient(135deg, #10b981 0%, #06b6d4 100%)',
    codeSnippet: 'ws.on("trade", (data) => render());'
  },
  {
    title: 'SaaS Automation Builder',
    desc: 'Drag-and-drop workflow visual automation interface. Integrate Slack, Email, Stripe and Discord services seamlessly.',
    tech: ['React.js', 'Framer Motion', 'Zustand', 'PostgreSQL'],
    demo: 'https://example.com',
    github: 'https://github.com',
    gradient: 'linear-gradient(135deg, #f43f5e 0%, #d946ef 100%)',
    codeSnippet: 'workflow.trigger("payment.success");'
  }
];

const Projects = () => {
  return (
    <section id="projects" style={{ padding: '6rem 0', position: 'relative' }}>
      <div className="container">
        {/* Title */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            style={{ fontSize: '2.5rem', marginBottom: '1rem' }}
          >
            My <span className="gradient-text">Projects</span>
          </motion.h2>
          <div style={{ width: '50px', height: '3px', backgroundColor: 'var(--primary)', margin: '0 auto' }}></div>
        </div>

        {/* Project List */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2.5rem' }}>
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="glass-card"
              style={{
                borderRadius: '1rem',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                height: '100%'
              }}
            >
              {/* simulated project image (Glassmorphic Mockup) */}
              <div
                style={{
                  height: '200px',
                  background: project.gradient,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  padding: '1.5rem',
                  overflow: 'hidden',
                }}
              >
                {/* Visual interface simulation */}
                <div
                  style={{
                    backgroundColor: 'rgba(15, 23, 42, 0.85)',
                    borderRadius: '0.5rem',
                    width: '100%',
                    height: '100%',
                    padding: '1rem',
                    fontFamily: 'monospace',
                    fontSize: '0.8rem',
                    color: '#67e8f9',
                    boxShadow: '0 10px 25px -10px rgba(0,0,0,0.5)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center'
                  }}
                >
                  <div style={{ display: 'flex', gap: '0.35rem', marginBottom: '0.5rem' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#ef4444' }}></div>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#eab308' }}></div>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#22c55e' }}></div>
                  </div>
                  <div style={{ color: '#a5b4fc' }}>// {project.title}</div>
                  <div style={{ color: '#f472b6', marginTop: '0.25rem' }}>{project.codeSnippet}</div>
                </div>
              </div>

              {/* Project Info */}
              <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem', fontWeight: 700 }}>
                  {project.title}
                </h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', flexGrow: 1 }}>
                  {project.desc}
                </p>

                {/* Tech Tags */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
                  {project.tech.map((tag, i) => (
                    <span
                      key={i}
                      style={{
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        backgroundColor: 'var(--border-color)',
                        color: 'var(--text-primary)',
                        padding: '0.25rem 0.6rem',
                        borderRadius: '0.25rem'
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div style={{ display: 'flex', gap: '1rem', marginTop: 'auto' }}>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary"
                    style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}
                  >
                    Demo <FiExternalLink />
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-secondary"
                    style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}
                  >
                    Code <FiGithub />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

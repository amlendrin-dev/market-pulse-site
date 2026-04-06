'use client';

import { useState } from 'react';
import Link from 'next/link';
import { newsletters } from '../data/newsletters';

function Header() {
  return (
    <header style={{
      padding: '20px 24px',
      borderBottom: '1px solid #1A1A1A',
      position: 'sticky',
      top: 0,
      background: 'rgba(10,10,10,0.9)',
      backdropFilter: 'blur(12px)',
      zIndex: 100,
    }}>
    <div style={{
      maxWidth: '720px',
      margin: '0 auto',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{
          width: '36px', height: '36px',
          background: '#00D4AA', borderRadius: '6px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontWeight: 900, fontSize: '14px', color: '#0A0A0A',
          letterSpacing: '-1px',
        }}>MP</div>
        <span style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: '13px', letterSpacing: '2px', color: '#F5F5F5',
        }}>MARKET PULSE</span>
      </div>
      <a
        href="https://substack.com/@marketpulsedaily1"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          padding: '8px 20px',
          border: '1px solid #00D4AA',
          borderRadius: '6px',
          fontFamily: "'Space Mono', monospace",
          fontSize: '11px', color: '#00D4AA',
          letterSpacing: '1px',
          transition: 'all 0.2s',
          cursor: 'pointer',
        }}
      >
        SUBSCRIBE
      </a>
    </div>
    </header>
  );
}

function Hero() {
  return (
    <section style={{
      padding: '80px 24px 60px',
      maxWidth: '720px',
      margin: '0 auto',
      position: 'relative',
    }}>
      <div style={{
        position: 'absolute', top: '20px', right: '-100px',
        width: '400px', height: '400px',
        background: 'radial-gradient(circle, rgba(0,212,170,0.04) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />
      <div style={{
        fontFamily: "'Space Mono', monospace",
        fontSize: '12px', letterSpacing: '4px', color: '#00D4AA',
        marginBottom: '20px',
      }}>
        DAILY NEWSLETTER
      </div>
      <h1 style={{
        fontSize: 'clamp(36px, 6vw, 56px)',
        fontWeight: 900,
        lineHeight: 1.05,
        letterSpacing: '-2px',
        marginBottom: '24px',
      }}>
        Markets before your<br />
        <span style={{ color: '#00D4AA' }}>morning coffee.</span>
      </h1>
      <p style={{
        fontSize: '18px',
        color: '#AAAAAA',
        lineHeight: 1.6,
        maxWidth: '500px',
        marginBottom: '40px',
      }}>
        The top market headlines explained in 5 minutes. Built for students and young investors who want to sound smart about markets without the fluff.
      </p>
      <div style={{
        display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center',
      }}>
        <a
          href="https://substack.com/@marketpulsedaily1"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            padding: '14px 32px',
            background: '#00D4AA',
            borderRadius: '8px',
            color: '#0A0A0A',
            fontWeight: 700,
            fontSize: '15px',
            cursor: 'pointer',
            transition: 'all 0.2s',
          }}
        >
          Subscribe — it's free
        </a>
        <a
          href="https://instagram.com/daily.marketpulse"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            padding: '14px 32px',
            border: '1px solid #333',
            borderRadius: '8px',
            color: '#AAAAAA',
            fontWeight: 500,
            fontSize: '15px',
            cursor: 'pointer',
          }}
        >
          Follow on Instagram
        </a>
      </div>
      <div style={{
        display: 'flex', gap: '32px', marginTop: '48px',
        paddingTop: '32px',
        borderTop: '1px solid #1A1A1A',
      }}>
        {[
          { label: 'FREQUENCY', value: 'Every weekday' },
          { label: 'READ TIME', value: '5 min or less' },
          { label: 'PRICE', value: 'Free' },
        ].map((item) => (
          <div key={item.label}>
            <div style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: '10px', letterSpacing: '2px', color: '#888',
              marginBottom: '4px',
            }}>{item.label}</div>
            <div style={{ fontSize: '14px', fontWeight: 600, color: '#F5F5F5' }}>
              {item.value}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function NewsletterCard({ newsletter }) {
  const typeColor = newsletter.type === 'preview' ? '#00D4AA' : newsletter.type === 'recap' ? '#FFD43B' : '#AAAAAA';
  const typeLabel = newsletter.type === 'preview' ? 'WEEKLY PREVIEW' : newsletter.type === 'recap' ? 'WEEKLY RECAP' : 'DAILY';

  return (
    <Link href={`/newsletter/${newsletter.slug}`}>
      <article style={{
        padding: '28px 28px',
        background: '#111',
        borderRadius: '10px',
        border: '1px solid #1A1A1A',
        cursor: 'pointer',
        transition: 'all 0.2s',
      }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = '#00D4AA30';
          e.currentTarget.style.background = '#141414';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = '#1A1A1A';
          e.currentTarget.style.background = '#111';
        }}
      >
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          marginBottom: '16px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: '10px', letterSpacing: '2px',
              color: typeColor,
              padding: '3px 8px',
              background: `${typeColor}15`,
              borderRadius: '4px',
            }}>
              {typeLabel}
            </span>
            <span style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: '11px', color: '#888',
            }}>
              {newsletter.readTime} read
            </span>
          </div>
          <span style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: '11px', color: '#666',
          }}>
            {newsletter.date}
          </span>
        </div>
        <h3 style={{
          fontSize: '22px', fontWeight: 800, color: '#F5F5F5',
          letterSpacing: '-0.5px', marginBottom: '8px',
        }}>
          {newsletter.title}
        </h3>
        <p style={{
          fontSize: '14px', color: '#AAAAAA', lineHeight: 1.5,
        }}>
          {newsletter.subtitle}
        </p>
        <div style={{
          display: 'flex', gap: '8px', marginTop: '16px', flexWrap: 'wrap',
        }}>
          {newsletter.stories.slice(0, 4).map((story, i) => (
            <span key={i} style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: '9px', letterSpacing: '1px',
              color: '#888', padding: '3px 8px',
              background: '#1A1A1A', borderRadius: '4px',
            }}>
              {story.category}
            </span>
          ))}
        </div>
      </article>
    </Link>
  );
}

function Archive() {
  return (
    <section style={{
      padding: '40px 24px 80px',
      maxWidth: '720px',
      margin: '0 auto',
    }}>
      <div style={{
        fontFamily: "'Space Mono', monospace",
        fontSize: '12px', letterSpacing: '4px', color: '#00D4AA',
        marginBottom: '24px',
      }}>
        LATEST ISSUES
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {newsletters.map((nl) => (
          <NewsletterCard key={nl.slug} newsletter={nl} />
        ))}
      </div>
      {newsletters.length === 0 && (
        <div style={{
          padding: '40px', textAlign: 'center',
          color: '#888', fontSize: '15px',
        }}>
          First issue drops Monday morning. Subscribe to get it.
        </div>
      )}
    </section>
  );
}

function Footer() {
  return (
    <footer style={{
      padding: '40px 24px',
      borderTop: '1px solid #1A1A1A',
      textAlign: 'center',
    }}>
      <div style={{
        fontFamily: "'Space Mono', monospace",
        fontSize: '11px', color: '#666', lineHeight: 1.8,
      }}>
        <div>Market Pulse Daily</div>
        <div style={{ marginTop: '8px' }}>
          <a href="https://instagram.com/daily.marketpulse" target="_blank" rel="noopener noreferrer" style={{ color: '#888', marginRight: '20px' }}>Instagram</a>
          <a href="https://substack.com/@marketpulsedaily1" target="_blank" rel="noopener noreferrer" style={{ color: '#888' }}>Substack</a>
        </div>
        <div style={{ marginTop: '12px', color: '#444' }}>
          Not financial advice. Just the news.
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <div style={{
        maxWidth: '720px', margin: '0 auto', padding: '0 24px',
      }}>
        <div style={{ width: '100%', height: '1px', background: 'linear-gradient(90deg, transparent, rgba(0,212,170,0.2), transparent)' }} />
      </div>
      <Archive />
      <Footer />
    </main>
  );
}

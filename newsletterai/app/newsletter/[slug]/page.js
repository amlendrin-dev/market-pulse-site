'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { getNewsletter } from '../../../data/newsletters';

function StoryBlock({ story, index }) {
  const color = story.sentiment === 'bullish' ? '#00D4AA' : '#FF4757';

  return (
    <div style={{
      padding: '28px 0',
      borderBottom: '1px solid #1A1A1A',
      position: 'relative',
    }}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: '12px',
        marginBottom: '16px',
      }}>
        <span style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: '13px', fontWeight: 700, color: '#00D4AA',
        }}>
          {index + 1}.
        </span>
        <span style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: '10px', letterSpacing: '3px', color: '#888',
        }}>
          {story.category}
        </span>
        <div style={{
          width: '6px', height: '6px', borderRadius: '50%',
          background: color,
          boxShadow: `0 0 8px ${color}60`,
        }} />
      </div>
      <h3 style={{
        fontSize: '22px', fontWeight: 800, color: '#F5F5F5',
        letterSpacing: '-0.5px', marginBottom: '12px', lineHeight: 1.3,
      }}>
        {story.headline}
      </h3>
      <p style={{
        fontSize: '15px', color: '#AAAAAA', lineHeight: 1.65,
        marginBottom: '16px',
      }}>
        {story.body}
      </p>
      {story.watch && (
        <div style={{
          display: 'flex', gap: '8px', alignItems: 'flex-start',
          padding: '14px 18px',
          background: '#141414',
          borderRadius: '8px',
          border: '1px solid #1A1A1A',
        }}>
          <span style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: '10px', letterSpacing: '2px', color: '#00D4AA',
            fontWeight: 700, whiteSpace: 'nowrap', marginTop: '2px',
          }}>
            WATCH
          </span>
          <span style={{
            fontSize: '13px', color: '#CCC', lineHeight: 1.5,
          }}>
            {story.watch}
          </span>
        </div>
      )}
    </div>
  );
}

export default function NewsletterPage() {
  const params = useParams();
  const newsletter = getNewsletter(params.slug);

  if (!newsletter) {
    return (
      <div style={{
        minHeight: '100vh', display: 'flex', alignItems: 'center',
        justifyContent: 'center', flexDirection: 'column', gap: '16px',
      }}>
        <div style={{ fontSize: '18px', color: '#888' }}>Newsletter not found</div>
        <Link href="/" style={{ color: '#00D4AA', fontSize: '14px' }}>← Back home</Link>
      </div>
    );
  }

  return (
    <main style={{ minHeight: '100vh' }}>
      {/* Header */}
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
        maxWidth: '680px',
        margin: '0 auto',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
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
        </Link>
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
          }}
        >
          SUBSCRIBE
        </a>
      </div>
      </header>

      {/* Article */}
      <article style={{
        maxWidth: '680px',
        margin: '0 auto',
        padding: '48px 24px 80px',
      }}>
        {/* Meta */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: '12px',
          marginBottom: '24px',
        }}>
          <span style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: '10px', letterSpacing: '2px',
            color: '#00D4AA',
            padding: '3px 8px',
            background: 'rgba(0,212,170,0.1)',
            borderRadius: '4px',
          }}>
            {newsletter.type === 'preview' ? 'WEEKLY PREVIEW' : newsletter.type === 'recap' ? 'WEEKLY RECAP' : 'DAILY'}
          </span>
          <span style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: '11px', color: '#666',
          }}>
            {newsletter.date} · {newsletter.day}
          </span>
          <span style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: '11px', color: '#666',
          }}>
            · {newsletter.readTime} read
          </span>
        </div>

        {/* Title */}
        <h1 style={{
          fontSize: 'clamp(32px, 5vw, 44px)',
          fontWeight: 900,
          lineHeight: 1.1,
          letterSpacing: '-1.5px',
          marginBottom: '12px',
        }}>
          {newsletter.title}
        </h1>
        <p style={{
          fontSize: '18px', color: '#AAAAAA',
          fontStyle: 'italic', marginBottom: '40px',
        }}>
          {newsletter.subtitle}
        </p>

        {/* Divider */}
        <div style={{
          width: '100%', height: '1px',
          background: 'linear-gradient(90deg, transparent, rgba(0,212,170,0.3), transparent)',
          marginBottom: '8px',
        }} />

        {/* Intro */}
        <p style={{
          fontSize: '15px', color: '#AAAAAA',
          padding: '24px 0', lineHeight: 1.6,
          borderBottom: '1px solid #1A1A1A',
        }}>
          Markets before your morning coffee. Here's what matters this week.
        </p>

        {/* Stories */}
        {newsletter.stories.map((story, i) => (
          <StoryBlock key={i} story={story} index={i} />
        ))}

        {/* Bottom Line */}
        <div style={{
          margin: '40px 0',
          padding: '28px',
          background: '#111',
          borderRadius: '10px',
          borderLeft: '3px solid #00D4AA',
        }}>
          <div style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: '10px', letterSpacing: '3px', color: '#00D4AA',
            marginBottom: '12px', fontWeight: 700,
          }}>
            THE BOTTOM LINE
          </div>
          <p style={{
            fontSize: '16px', color: '#F5F5F5', lineHeight: 1.6,
            fontWeight: 500,
          }}>
            {newsletter.bottomLine}
          </p>
        </div>

        {/* CTA */}
        <div style={{
          textAlign: 'center',
          padding: '40px 0',
          borderTop: '1px solid #1A1A1A',
        }}>
          <p style={{
            fontSize: '15px', color: '#888', marginBottom: '8px',
          }}>
            {newsletter.type === 'preview'
              ? "That's your preview. See you Friday for the recap."
              : "That's your recap. See you Monday for what's next."}
          </p>
          <p style={{
            fontSize: '13px', color: '#666', marginBottom: '32px',
          }}>
            — Market Pulse Daily
          </p>
          <a
            href="https://substack.com/@marketpulsedaily1"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-block',
              padding: '14px 32px',
              background: '#00D4AA',
              borderRadius: '8px',
              color: '#0A0A0A',
              fontWeight: 700,
              fontSize: '15px',
            }}
          >
            Subscribe — it's free
          </a>
          <p style={{
            fontSize: '13px', color: '#666', marginTop: '16px',
            fontStyle: 'italic',
          }}>
            Share this with someone who needs to stop sleeping on markets.
          </p>
        </div>
      </article>

      {/* Footer */}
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
    </main>
  );
}

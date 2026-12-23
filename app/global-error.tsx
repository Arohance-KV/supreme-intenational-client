'use client';

// Only shown when the root layout itself fails, so it brings its own <html> and styles.
export default function GlobalError({ unstable_retry }: { error: Error & { digest?: string }; unstable_retry: () => void }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: 'system-ui, sans-serif', background: '#eef0f8', color: '#16173a', textAlign: 'center' }}>
        <title>Something went wrong</title>
        <h1 style={{ margin: 0, fontSize: 32 }}>This page didn&apos;t load</h1>
        <p style={{ margin: '12px 24px 28px' }}>Something went wrong on our side. Please try again in a moment.</p>
        <button type="button" onClick={() => unstable_retry()} style={{ border: 0, borderRadius: 999, padding: '14px 26px', fontSize: 15, fontWeight: 700, color: '#fff', background: '#2a2b6a', cursor: 'pointer' }}>Try again</button>
      </body>
    </html>
  );
}

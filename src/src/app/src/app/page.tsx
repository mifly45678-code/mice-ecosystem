import Link from 'next/link';

const SAMPLE_ITEMS = [
  { id: '1', title: 'iPhone 15 Pro 256GB', price: 'LKR 245,000', location: 'Colombo', seller: 'Kavindu', status: 'In Stock' },
  { id: '2', title: 'Ergonomic Mesh Chair', price: 'LKR 58,000', location: 'Kandy', seller: 'Nethmi', status: 'In Stock' },
  { id: '3', title: 'Sony WH-1000XM5', price: 'LKR 92,500', location: 'Galle', seller: 'Tharindu', status: 'Low Stock' },
];

export default function HomePage() {
  return (
    <main style={{ maxWidth: 1120, margin: '0 auto', padding: '20px 16px 88px' }}>
      <header
        className="liquid-glass"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderRadius: 999,
          padding: '10px 18px',
          marginBottom: 24,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <img
            src="/branding/mice-logo.png"
            alt="MICE"
            width={34}
            height={34}
            style={{ borderRadius: 8, objectFit: 'contain' }}
          />
          <strong>MICE</strong>
        </div>
        <div style={{ display: 'flex', gap: 10, fontSize: 13 }}>
          <Link href="/admin" style={{ textDecoration: 'none', color: 'inherit', padding: '6px 12px' }}>
            Admin
          </Link>
        </div>
      </header>

      <section
        style={{
          borderRadius: 28,
          padding: '32px 24px',
          background: 'linear-gradient(135deg, #0f172a, #1e1b4b)',
          color: '#fff',
          marginBottom: 20,
        }}
      >
        <h1 style={{ margin: 0, fontSize: 32 }}>MICE Marketplace</h1>
        <p style={{ margin: '8px 0 0', opacity: 0.8 }}>
          Liquid Glass storefront — ready for Vercel & PWA install.
        </p>
      </section>

      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
        {SAMPLE_ITEMS.map((item) => (
          <article
            key={item.id}
            style={{
              background: 'var(--bg-elevated)',
              borderRadius: 22,
              padding: 16,
              border: '1px solid rgba(0,0,0,0.06)',
            }}
          >
            <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{item.status} • {item.location}</div>
            <h2 style={{ margin: '6px 0', fontSize: 17 }}>{item.title}</h2>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Seller: {item.seller}</div>
            <div style={{ marginTop: 12, fontWeight: 700, fontSize: 18 }}>{item.price}</div>
          </article>
        ))}
      </section>
    </main>
  );
}

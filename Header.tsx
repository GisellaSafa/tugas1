'use client'

interface HeaderProps {
  searchQuery: string
  setSearchQuery: (query: string) => void
}

export default function Header({ searchQuery, setSearchQuery }: HeaderProps) {
  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center', 
      marginBottom: '32px', 
      flexWrap: 'wrap', 
      gap: '16px' 
    }}>
      <div>
        <h2 style={{ fontSize: '28px', fontWeight: '700', color: '#0f172a', marginBottom: '8px' }}>
          Good Morning Sara
        </h2>
        <p style={{ color: '#64748b', fontSize: '14px', lineHeight: 1.5 }}>
          You have 75 new applications. It is a lot of work for you!<br />
          So keep calm.
        </p>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          backgroundColor: 'white', 
          border: '1px solid #e2e8f0', 
          borderRadius: '12px', 
          padding: '10px 16px', 
          width: '250px' 
        }}>
          <span style={{ fontSize: '14px', marginRight: '8px', color: '#94a3b8' }}>🔍</span>
          <input
            type="text"
            placeholder="Searching..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ 
              background: 'none', 
              border: 'none', 
              outline: 'none', 
              fontSize: '14px', 
              width: '100%' 
            }}
          />
        </div>
        <button style={{ 
          padding: '10px 24px', 
          backgroundColor: '#3b82f6', 
          color: 'white', 
          border: 'none', 
          borderRadius: '12px', 
          fontSize: '14px', 
          fontWeight: '600', 
          cursor: 'pointer',
          transition: 'all 0.2s'
        }}>
          Recruitment
        </button>
      </div>
    </div>
  )
}
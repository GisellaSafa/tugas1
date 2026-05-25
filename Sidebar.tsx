'use client'

export default function Sidebar() {
  const menuItems = [
    { name: 'Dashboard', icon: '🏠' },
    { name: 'Recruitment', icon: '👥' },
    { name: 'Interview', icon: '💬' },
    { name: 'Onboarding', icon: '📝' },
    { name: 'Interview Task', icon: '📋' },
    { name: 'Appointments', icon: '📅' },
    { name: 'Training', icon: '🎓' },
  ]

  return (
    <div style={{
      width: '260px',
      backgroundColor: '#1e293b',
      height: '100vh',
      position: 'fixed',
      left: 0,
      top: 0,
      overflowY: 'auto',
      boxShadow: '4px 0 20px rgba(0,0,0,0.1)',
      zIndex: 100,
    }}>
      <div style={{ padding: '24px 20px' }}>
        {/* Logo */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          marginBottom: '32px',
          paddingBottom: '20px',
          borderBottom: '1px solid #334155',
        }}>
          <div style={{
            width: '40px',
            height: '40px',
            backgroundColor: '#3b82f6',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '20px',
          }}>
            🚀
          </div>
          <div>
            <h1 style={{ fontSize: '20px', fontWeight: 'bold', color: 'white', margin: 0 }}>Hireism</h1>
            <p style={{ fontSize: '10px', color: '#94a3b8', margin: 0 }}>Recruitment</p>
          </div>
        </div>

        {/* Menu Items */}
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {menuItems.map((item, idx) => (
            <button
              key={idx}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                padding: '12px 14px',
                borderRadius: '12px',
                width: '100%',
                backgroundColor: item.name === 'Dashboard' ? '#3b82f6' : 'transparent',
                color: item.name === 'Dashboard' ? 'white' : '#cbd5e1',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              <span style={{ fontSize: '20px' }}>{item.icon}</span>
              <span style={{ fontSize: '14px', fontWeight: '500' }}>{item.name}</span>
            </button>
          ))}
        </nav>

        {/* User Profile */}
        <div style={{
          marginTop: 'auto',
          paddingTop: '20px',
          borderTop: '1px solid #334155',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
        }}>
          <div style={{
            width: '40px',
            height: '40px',
            background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '16px',
            color: 'white',
          }}>
            S
          </div>
          <div>
            <p style={{ fontSize: '14px', fontWeight: '600', color: 'white', margin: 0 }}>Sara</p>
            <p style={{ fontSize: '10px', color: '#94a3b8', margin: 0 }}>Admin</p>
          </div>
        </div>
      </div>
    </div>
  )
}
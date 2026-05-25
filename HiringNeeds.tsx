'use client'

interface HiringNeedsProps {
  searchQuery: string
}

const hiringData = [
  { name: 'Confidence', position: 'UI/UX Designer', applicants: 12, status: 'Active' },
  { name: 'Interview Task', position: 'Frontend Developer', applicants: 8, status: 'Review' },
  { name: 'Appointments', position: 'Backend Developer', applicants: 6, status: 'Scheduled' },
  { name: 'Training', position: 'Full Stack Developer', applicants: 15, status: 'Ongoing' },
]

export default function HiringNeeds({ searchQuery }: HiringNeedsProps) {
  const filteredData = hiringData.filter(item =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.position.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div style={{ 
      backgroundColor: 'white', 
      borderRadius: '16px', 
      padding: '20px', 
      border: '1px solid #e2e8f0' 
    }}>
      <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#0f172a', marginBottom: '16px' }}>
        You Need to hire
      </h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {filteredData.map((item, idx) => (
          <div 
            key={idx} 
            style={{ 
              padding: '12px', 
              backgroundColor: '#f8fafc', 
              borderRadius: '12px',
              transition: 'all 0.2s'
            }}
          >
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center', 
              flexWrap: 'wrap', 
              gap: '12px' 
            }}>
              <div>
                <h4 style={{ fontSize: '15px', fontWeight: '600', color: '#0f172a', marginBottom: '4px' }}>
                  {item.name}
                </h4>
                <p style={{ fontSize: '13px', color: '#64748b' }}>{item.position}</p>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px' }}>
                <span style={{ fontSize: '12px', color: '#3b82f6', fontWeight: '500' }}>
                  {item.applicants} applicants
                </span>
                <span style={{ 
                  display: 'inline-block', 
                  padding: '4px 10px', 
                  borderRadius: '20px', 
                  fontSize: '11px', 
                  fontWeight: '600',
                  backgroundColor: item.status === 'Active' ? '#dbeafe' : '#fef3c7',
                  color: item.status === 'Active' ? '#2563eb' : '#d97706',
                }}>
                  {item.status}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
'use client'

interface RecruitmentProgressProps {
  searchQuery: string
}

const progressData = [
  { name: 'Fashion', position: 'UI Designer', stage: 'Interview', progress: 65 },
  { name: 'Jina Dye', position: 'Frontend Dev', stage: 'Task', progress: 40 },
  { name: 'Sam Brown', position: 'Backend Dev', stage: 'Technical Test', progress: 75 },
  { name: 'Jah Samir', position: 'Full Stack', stage: 'Final Interview', progress: 90 },
  { name: 'Sam Brown', position: 'DevOps', stage: 'HR Review', progress: 30 },
  { name: 'Jina Dye', position: 'Product Manager', stage: 'Screening', progress: 20 },
  { name: 'Jah Samir', position: 'QA Engineer', stage: 'Offer', progress: 95 },
]

export default function RecruitmentProgress({ searchQuery }: RecruitmentProgressProps) {
  const filteredData = progressData.filter(item =>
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
        Recruitment Progress
      </h3>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #e2e8f0' }}>
              <th style={{ textAlign: 'left', padding: '12px 8px', fontSize: '13px', fontWeight: '600', color: '#64748b' }}>Name</th>
              <th style={{ textAlign: 'left', padding: '12px 8px', fontSize: '13px', fontWeight: '600', color: '#64748b' }}>Position</th>
              <th style={{ textAlign: 'left', padding: '12px 8px', fontSize: '13px', fontWeight: '600', color: '#64748b' }}>Stage</th>
              <th style={{ textAlign: 'left', padding: '12px 8px', fontSize: '13px', fontWeight: '600', color: '#64748b' }}>Progress</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((item, idx) => (
              <tr key={idx} style={{ borderBottom: '1px solid #f1f5f9' }}>
                <td style={{ padding: '12px 8px', fontSize: '14px' }}>
                  <span style={{ fontWeight: '500', color: '#0f172a' }}>{item.name}</span>
                </td>
                <td style={{ padding: '12px 8px', fontSize: '14px', color: '#334155' }}>{item.position}</td>
                <td style={{ padding: '12px 8px' }}>
                  <span style={{ 
                    display: 'inline-block', 
                    padding: '4px 10px', 
                    backgroundColor: '#e0e7ff', 
                    color: '#4338ca', 
                    borderRadius: '20px', 
                    fontSize: '11px', 
                    fontWeight: '500' 
                  }}>
                    {item.stage}
                  </span>
                </td>
                <td style={{ padding: '12px 8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ flex: 1, height: '6px', backgroundColor: '#e2e8f0', borderRadius: '3px', overflow: 'hidden' }}>
                      <div style={{ 
                        width: `${item.progress}%`, 
                        height: '100%', 
                        backgroundColor: '#3b82f6', 
                        borderRadius: '3px',
                        transition: 'width 0.3s'
                      }} />
                    </div>
                    <span style={{ fontSize: '12px', color: '#64748b', minWidth: '35px' }}>{item.progress}%</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
'use client'

interface NewApplicantsProps {
  searchQuery: string
}

const applicantsData = [
  { name: 'Mise Tyion', role: 'Assistant', score: 34, recruiter: 23 },
  { name: 'Zara Thomas', role: 'Assistant', score: 34, recruiter: 23 },
  { name: 'Naima Abrar', role: 'Assistant', score: 34, recruiter: 23 },
  { name: 'John Samuel', role: 'Assistant', score: 34, recruiter: 23 },
]

export default function NewApplicants({ searchQuery }: NewApplicantsProps) {
  const filteredData = applicantsData.filter(item =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div style={{ 
      backgroundColor: 'white', 
      borderRadius: '16px', 
      padding: '20px', 
      border: '1px solid #e2e8f0' 
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#0f172a', margin: 0 }}>New Applicants</h3>
        <button style={{ background: 'none', border: 'none', color: '#3b82f6', fontSize: '12px', cursor: 'pointer' }}>
          View All
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {filteredData.map((applicant, idx) => (
          <div 
            key={idx} 
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '12px', 
              padding: '8px 0', 
              borderBottom: '1px solid #f1f5f9' 
            }}
          >
            <div style={{ 
              width: '40px', 
              height: '40px', 
              backgroundColor: '#f1f5f9', 
              borderRadius: '50%', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              fontWeight: 'bold', 
              color: '#475569' 
            }}>
              {applicant.name.charAt(0)}
            </div>
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: '14px', fontWeight: '500', color: '#0f172a', margin: 0 }}>{applicant.name}</p>
              <p style={{ fontSize: '11px', color: '#94a3b8', marginTop: '2px' }}>
                Assistant: {applicant.score} | Recruiter: {applicant.recruiter}
              </p>
            </div>
            <button style={{ background: 'none', border: 'none', color: '#3b82f6', fontSize: '12px', cursor: 'pointer' }}>
              View All
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
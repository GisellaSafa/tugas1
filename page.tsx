'use client'

import { useState } from 'react'
import Sidebar from './components/Sidebar'   // ← TAMBAHKAN INI

export default function DashboardPage() {
  const [searchQuery, setSearchQuery] = useState('')

  const hiringData = [
    { name: 'Confidence', position: 'UI/UX Designer', applicants: 12, status: 'Active' },
    { name: 'Interview Task', position: 'Frontend Developer', applicants: 8, status: 'Review' },
    { name: 'Appointments', position: 'Backend Developer', applicants: 6, status: 'Scheduled' },
    { name: 'Training', position: 'Full Stack Developer', applicants: 15, status: 'Ongoing' },
  ]

  const progressData = [
    { name: 'Fashion', position: 'UI Designer', stage: 'Interview', progress: 65 },
    { name: 'Jina Dye', position: 'Frontend Dev', stage: 'Task', progress: 40 },
    { name: 'Sam Brown', position: 'Backend Dev', stage: 'Technical Test', progress: 75 },
    { name: 'Jah Samir', position: 'Full Stack', stage: 'Final Interview', progress: 90 },
    { name: 'Sam Brown', position: 'DevOps', stage: 'HR Review', progress: 30 },
    { name: 'Jina Dye', position: 'Product Manager', stage: 'Screening', progress: 20 },
    { name: 'Jah Samir', position: 'QA Engineer', stage: 'Offer', progress: 95 },
  ]

  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  const calendarDays = [22, 23, 24, 25, 26, 27, 28, 29, 30, 31]

  const applicantsData = [
    { name: 'Mise Tyion', score: 34, recruiter: 23 },
    { name: 'Zara Thomas', score: 34, recruiter: 23 },
    { name: 'Naima Abrar', score: 34, recruiter: 23 },
    { name: 'John Samuel', score: 34, recruiter: 23 },
    { name: 'Zara Thomas', score: 34, recruiter: 23 },
    { name: 'John Samuel', score: 34, recruiter: 23 },
  ]

  const trainingData = [
    { name: 'Mise Tyion', score: 34, recruiter: 23 },
    { name: 'Zara Thomas', score: 34, recruiter: 23 },
    { name: 'John Samuel', score: 34, recruiter: 23 },
  ]

  const filteredHiring = hiringData.filter(item =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.position.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const filteredProgress = progressData.filter(item =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.position.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const filteredApplicants = applicantsData.filter(item =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const filteredTraining = trainingData.filter(item =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8fafc' }}>
      
      {/* SIDEBAR DI SINI */}
      <Sidebar />

      {/* MAIN CONTENT - tambah marginLeft */}
      <div style={{ 
        flex: 1, 
        marginLeft: '260px',  // ← INI YANG PENTING
        padding: '28px 32px', 
        overflowX: 'auto' 
      }}>
        {/* Header */}
        <div style={{ marginBottom: '32px' }}>
          <h2 style={{ fontSize: '28px', fontWeight: '700', color: '#0f172a', marginBottom: '8px' }}>
            Good Morning Sara
          </h2>
          <p style={{ color: '#64748b', fontSize: '14px' }}>
            You have 75 new applications. It is a lot of work for you!<br />
            So keep calm.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '24px' }}>
          {/* LEFT COLUMN */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* You Need to Hire */}
            <div style={{ backgroundColor: 'white', borderRadius: '16px', padding: '20px', border: '1px solid #e2e8f0' }}>
              <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '16px' }}>You Need to hire</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {filteredHiring.map((item, idx) => (
                  <div key={idx} style={{ padding: '12px', backgroundColor: '#f8fafc', borderRadius: '12px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <h4 style={{ fontSize: '15px', fontWeight: '600', marginBottom: '4px' }}>{item.name}</h4>
                        <p style={{ fontSize: '13px', color: '#64748b' }}>{item.position}</p>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <span style={{ fontSize: '12px', color: '#3b82f6', fontWeight: '500' }}>{item.applicants} applicants</span>
                        <span style={{
                          display: 'block',
                          padding: '4px 10px',
                          borderRadius: '20px',
                          fontSize: '11px',
                          fontWeight: '600',
                          marginTop: '4px',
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

            {/* Recruitment Progress */}
            <div style={{ backgroundColor: 'white', borderRadius: '16px', padding: '20px', border: '1px solid #e2e8f0' }}>
              <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '16px' }}>Recruitment Progress</h3>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid #e2e8f0' }}>
                      <th style={{ textAlign: 'left', padding: '12px 8px', fontSize: '13px', color: '#64748b' }}>Name</th>
                      <th style={{ textAlign: 'left', padding: '12px 8px', fontSize: '13px', color: '#64748b' }}>Position</th>
                      <th style={{ textAlign: 'left', padding: '12px 8px', fontSize: '13px', color: '#64748b' }}>Stage</th>
                      <th style={{ textAlign: 'left', padding: '12px 8px', fontSize: '13px', color: '#64748b' }}>Progress</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProgress.map((item, idx) => (
                      <tr key={idx} style={{ borderBottom: '1px solid #f1f5f9' }}>
                        <td style={{ padding: '12px 8px', fontWeight: '500' }}>{item.name}</td>
                        <td style={{ padding: '12px 8px', color: '#64748b' }}>{item.position}</td>
                        <td style={{ padding: '12px 8px' }}>
                          <span style={{ padding: '4px 10px', backgroundColor: '#e0e7ff', borderRadius: '20px', fontSize: '11px' }}>{item.stage}</span>
                        </td>
                        <td style={{ padding: '12px 8px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <div style={{ flex: 1, height: '6px', backgroundColor: '#e2e8f0', borderRadius: '3px' }}>
                              <div style={{ width: `${item.progress}%`, height: '6px', backgroundColor: '#3b82f6', borderRadius: '3px' }} />
                            </div>
                            <span style={{ fontSize: '12px' }}>{item.progress}%</span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* Schedule Calendar */}
            <div style={{ backgroundColor: 'white', borderRadius: '16px', padding: '20px', border: '1px solid #e2e8f0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                <h3 style={{ fontSize: '16px', fontWeight: '600' }}>Schedule Calendar</h3>
                <button style={{ background: 'none', border: 'none', color: '#3b82f6', fontSize: '12px', cursor: 'pointer' }}>View All</button>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px', marginBottom: '12px' }}>
                {weekDays.map((day, idx) => (
                  <span key={idx} style={{ fontSize: '11px', color: '#94a3b8', textAlign: 'center' }}>{day}</span>
                ))}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '6px' }}>
                {calendarDays.map((date, idx) => (
                  <div key={idx} style={{
                    padding: '8px 0',
                    textAlign: 'center',
                    fontSize: '13px',
                    fontWeight: date === 25 ? '600' : '400',
                    backgroundColor: date === 25 ? '#3b82f6' : 'transparent',
                    color: date === 25 ? 'white' : '#334155',
                    borderRadius: '8px',
                    cursor: 'pointer',
                  }}>
                    {date}
                  </div>
                ))}
              </div>
            </div>

            {/* New Applicants */}
            <div style={{ backgroundColor: 'white', borderRadius: '16px', padding: '20px', border: '1px solid #e2e8f0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                <h3 style={{ fontSize: '16px', fontWeight: '600' }}>New Applicants</h3>
                <button style={{ background: 'none', border: 'none', color: '#3b82f6', fontSize: '12px', cursor: 'pointer' }}>View All</button>
              </div>
              {filteredApplicants.map((applicant, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 0', borderBottom: '1px solid #f1f5f9' }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    backgroundColor: '#f1f5f9',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 'bold',
                  }}>
                    {applicant.name.charAt(0)}
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontWeight: '500', margin: 0 }}>{applicant.name}</p>
                    <p style={{ fontSize: '11px', color: '#94a3b8', margin: 0 }}>Assistant: {applicant.score} | Recruiter: {applicant.recruiter}</p>
                  </div>
                  <button style={{ background: 'none', border: 'none', color: '#3b82f6', fontSize: '12px', cursor: 'pointer' }}>View</button>
                </div>
              ))}
            </div>

            {/* Ready For Training */}
            <div style={{ backgroundColor: 'white', borderRadius: '16px', padding: '20px', border: '1px solid #e2e8f0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                <h3 style={{ fontSize: '16px', fontWeight: '600' }}>Ready For Training</h3>
                <button style={{ background: 'none', border: 'none', color: '#3b82f6', fontSize: '12px', cursor: 'pointer' }}>View All</button>
              </div>
              {filteredTraining.map((trainee, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 0', borderBottom: '1px solid #f1f5f9' }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    backgroundColor: '#f1f5f9',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 'bold',
                  }}>
                    {trainee.name.charAt(0)}
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontWeight: '500', margin: 0 }}>{trainee.name}</p>
                    <p style={{ fontSize: '11px', color: '#94a3b8', margin: 0 }}>Assistant: {trainee.score} | Recruiter: {trainee.recruiter}</p>
                  </div>
                  <button style={{ background: 'none', border: 'none', color: '#3b82f6', fontSize: '12px', cursor: 'pointer' }}>View</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
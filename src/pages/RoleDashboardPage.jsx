import { useEffect, useMemo, useState } from 'react'
import { useAuth } from '../context/useAuth'

const roleConfig = {
  student: {
    kicker: 'Welcome back',
    title: 'Student Dashboard',
    subtitle: 'Track your progress and continue your learning journey.',
    stats: [
      { label: 'Total Score', value: '0', hint: 'points earned' },
      { label: 'Assessments Completed', value: '0', hint: 'completed' },
      { label: 'Average Score', value: '0%', hint: 'performance' },
      { label: 'New Assessments', value: '0', hint: 'available' },
    ],
    sections: [
      {
        title: 'Recent Assessments',
        subtitle: 'Your latest assessment results',
        empty: 'No assessments completed yet.',
      },
      {
        title: 'Skill Progress',
        subtitle: 'Your skill development overview',
        empty: 'Complete assessments to track progress.',
      },
    ],
  },
  recruiter: {
    kicker: 'Recruiter workspace',
    title: 'Candidate Discovery',
    subtitle: 'Find and evaluate talent based on verified skills.',
    stats: [
      { label: 'Total Candidates', value: '0', hint: 'profiles' },
      { label: 'Top Skills', value: '0', hint: 'indexed' },
      { label: 'Search Results', value: '0', hint: 'matching' },
    ],
    sections: [
      {
        title: 'Candidates',
        subtitle: '0 candidates found',
        empty: 'No candidates found',
      },
    ],
    showSearch: true,
  },
  admin: {
    kicker: 'Platform management',
    title: 'Admin Dashboard',
    subtitle: 'Monitor users, assessments, and platform activity.',
    stats: [
      { label: 'Total Students', value: '1', hint: 'registered' },
      { label: 'Assessments', value: '0', hint: 'published' },
      { label: 'Submissions', value: '0', hint: 'received' },
      { label: 'Avg Score', value: '0%', hint: 'overall' },
    ],
    sections: [
      {
        title: 'Assessments',
        subtitle: 'Manage and monitor assessment content',
        empty: 'No assessments yet. Create one above.',
      },
    ],
    showTabs: true,
  },
}

function RoleDashboardPage() {
  const { user, logout } = useAuth()
  const role = user?.role || 'student'
  const data = roleConfig[role] || roleConfig.student
  const initials = user?.name?.trim()?.[0]?.toUpperCase() || role[0].toUpperCase()
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [assessmentTitle, setAssessmentTitle] = useState('')
  const [questions, setQuestions] = useState([
    { text: '', options: ['', '', '', ''], correctAnswer: '' },
  ])
  const [assessments, setAssessments] = useState(() => {
    const stored = localStorage.getItem('emergent-admin-assessments')
    if (!stored) return []
    try {
      const parsed = JSON.parse(stored)
      return Array.isArray(parsed) ? parsed : []
    } catch {
      localStorage.removeItem('emergent-admin-assessments')
      return []
    }
  })
  const availableAssessments = useMemo(
    () =>
      assessments.map((assessment) => ({
        id: assessment.id,
        title: assessment.title,
        questionCount: assessment.questions.length,
        createdAt: assessment.createdAt,
      })),
    [assessments],
  )

  useEffect(() => {
    if (role === 'admin') {
      localStorage.setItem('emergent-admin-assessments', JSON.stringify(assessments))
    }
  }, [assessments, role])

  const renderedStats = useMemo(() => {
    if (role === 'admin') {
      return data.stats.map((stat) =>
        stat.label === 'Assessments' ? { ...stat, value: String(assessments.length) } : stat,
      )
    }
    if (role === 'student') {
      return data.stats.map((stat) =>
        stat.label === 'New Assessments'
          ? { ...stat, value: String(availableAssessments.length) }
          : stat,
      )
    }
    return data.stats
  }, [assessments.length, availableAssessments.length, data.stats, role])

  const updateQuestion = (idx, key, value) => {
    setQuestions((prev) =>
      prev.map((question, index) => (index === idx ? { ...question, [key]: value } : question)),
    )
  }

  const updateOption = (qIdx, optionIdx, value) => {
    setQuestions((prev) =>
      prev.map((question, index) => {
        if (index !== qIdx) return question
        const nextOptions = question.options.map((option, oIndex) =>
          oIndex === optionIdx ? value : option,
        )
        return { ...question, options: nextOptions }
      }),
    )
  }

  const addQuestion = () => {
    setQuestions((prev) => [
      ...prev,
      { text: '', options: ['', '', '', ''], correctAnswer: '' },
    ])
  }

  const closeModal = () => {
    setShowCreateModal(false)
    setAssessmentTitle('')
    setQuestions([{ text: '', options: ['', '', '', ''], correctAnswer: '' }])
  }

  const createAssessment = (event) => {
    event.preventDefault()
    const title = assessmentTitle.trim()
    if (!title) return

    const cleanedQuestions = questions.map((question) => ({
      text: question.text.trim(),
      options: question.options.map((option) => option.trim()),
      correctAnswer: question.correctAnswer.trim(),
    }))

    const hasEmpty = cleanedQuestions.some(
      (question) =>
        !question.text ||
        !question.correctAnswer ||
        question.options.some((option) => !option),
    )
    if (hasEmpty) return

    setAssessments((prev) => [
      {
        id: crypto.randomUUID(),
        title,
        questions: cleanedQuestions,
        createdAt: new Date().toISOString(),
      },
      ...prev,
    ])
    closeModal()
  }

  return (
    <main className="role-page">
      <section className="role-shell">
        <header className="role-top">
          <p className="role-brand">Emergent</p>
          <button className="role-avatar" onClick={logout} title="Logout">
            {initials}
          </button>
        </header>

        <div className="role-headline-wrap">
          <div className="role-headline">
            <p>{data.kicker}</p>
            <h1>{data.title}</h1>
            <span>{data.subtitle}</span>
          </div>
          {role === 'admin' && (
            <button className="create-assessment-btn" onClick={() => setShowCreateModal(true)}>
              + Create Assessment
            </button>
          )}
        </div>

        <section className={`role-stats ${data.stats.length === 3 ? 'three' : ''}`}>
          {renderedStats.map((item) => (
            <article key={item.label}>
              <p>{item.label}</p>
              <h3>{item.value}</h3>
              <span>{item.hint}</span>
            </article>
          ))}
        </section>

        {data.showTabs && (
          <div className="role-tabs">
            <button type="button">Assessments</button>
            <button type="button">Students</button>
            <button type="button">Submissions</button>
          </div>
        )}

        {data.showSearch && (
          <div className="role-search">
            <input type="text" placeholder="Search by name, email, or skill..." />
          </div>
        )}

        <section className={`role-panels ${data.sections.length === 1 ? 'single' : ''}`}>
          {data.sections.map((section) => (
            <article key={section.title}>
              <h2>{section.title}</h2>
              <p>{section.subtitle}</p>
              {role === 'admin' && section.title === 'Assessments' ? (
                assessments.length > 0 ? (
                  <div className="assessment-list">
                    {assessments.map((assessment) => (
                      <section key={assessment.id} className="assessment-item">
                        <h3>{assessment.title}</h3>
                        <p>{assessment.questions.length} questions</p>
                        <span>
                          Created {new Date(assessment.createdAt).toLocaleDateString()}
                        </span>
                      </section>
                    ))}
                  </div>
                ) : (
                  <div>{section.empty}</div>
                )
              ) : role === 'student' && section.title === 'Recent Assessments' ? (
                availableAssessments.length > 0 ? (
                  <div className="assessment-list">
                    {availableAssessments.map((assessment) => (
                      <section key={assessment.id} className="assessment-item">
                        <h3>{assessment.title}</h3>
                        <p>{assessment.questionCount} questions</p>
                        <span>
                          Available since{' '}
                          {new Date(assessment.createdAt).toLocaleDateString()}
                        </span>
                      </section>
                    ))}
                  </div>
                ) : (
                  <div>{section.empty}</div>
                )
              ) : (
                <div>{section.empty}</div>
              )}
            </article>
          ))}
        </section>

        <footer className="role-footer">
          <p>Emergent</p>
          <span>{user?.role || 'student'} workspace</span>
        </footer>
      </section>

      {role === 'admin' && showCreateModal && (
        <div className="assessment-modal-backdrop" onClick={closeModal}>
          <section className="assessment-modal" onClick={(event) => event.stopPropagation()}>
            <button className="assessment-close" onClick={closeModal}>
              x
            </button>
            <h2>Create Assessment</h2>
            <p>Add questions and answers for a new assessment</p>

            <form className="assessment-form" onSubmit={createAssessment}>
              <label htmlFor="assessmentTitle">Assessment Title</label>
              <input
                id="assessmentTitle"
                value={assessmentTitle}
                onChange={(event) => setAssessmentTitle(event.target.value)}
                placeholder="e.g. JavaScript Fundamentals"
                required
              />

              <div className="questions-header">
                <h3>Questions</h3>
                <button type="button" onClick={addQuestion}>
                  + Add Question
                </button>
              </div>

              {questions.map((question, qIndex) => (
                <section key={qIndex} className="question-card">
                  <h4>Question {qIndex + 1}</h4>

                  <label htmlFor={`questionText-${qIndex}`}>Question Text</label>
                  <textarea
                    id={`questionText-${qIndex}`}
                    value={question.text}
                    onChange={(event) => updateQuestion(qIndex, 'text', event.target.value)}
                    placeholder="Enter your question..."
                    required
                  />

                  <p>Options</p>
                  {question.options.map((option, optionIdx) => (
                    <input
                      key={optionIdx}
                      value={option}
                      onChange={(event) =>
                        updateOption(qIndex, optionIdx, event.target.value)
                      }
                      placeholder={`Option ${optionIdx + 1}`}
                      required
                    />
                  ))}

                  <label htmlFor={`correctAnswer-${qIndex}`}>Correct Answer</label>
                  <input
                    id={`correctAnswer-${qIndex}`}
                    value={question.correctAnswer}
                    onChange={(event) =>
                      updateQuestion(qIndex, 'correctAnswer', event.target.value)
                    }
                    placeholder="Exact text of the correct option"
                    required
                  />
                </section>
              ))}

              <button type="submit" className="assessment-submit">
                Create Assessment
              </button>
            </form>
          </section>
        </div>
      )}
    </main>
  )
}

export default RoleDashboardPage

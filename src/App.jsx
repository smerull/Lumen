import { useEffect, useRef, useState } from 'react'
import Sidebar from './components/ui/Sidebar.jsx'
import Landing from './screens/Landing.jsx'
import Login from './screens/Login.jsx'
import Dashboard from './screens/Dashboard.jsx'
import Assessment from './screens/Assessment.jsx'
import Result from './screens/Result.jsx'
import History from './screens/History.jsx'
import Analytics from './screens/Analytics.jsx'
import Chat from './screens/Chat.jsx'
import Loading from './screens/Loading.jsx'
import { I18N } from './data/i18n.js'
import { SAMPLE_HISTORY } from './data/sample.js'
import { getStoredUser, signOut as gSignOut } from './utils/googleAuth.js'

export default function App() {
  const [lang, setLang] = useState('id')
  const [user, setUser] = useState(() => getStoredUser())
  const [route, setRoute] = useState(() => (getStoredUser() ? 'dashboard' : 'landing'))
  const [modelReady, setModelReady] = useState(false)
  const [loadStage, setLoadStage] = useState('building')
  const [trainData, setTrainData] = useState(null)
  const [errorMsg, setErrorMsg] = useState('')

  const [history, setHistory] = useState(SAMPLE_HISTORY)
  const [pendingSymptoms, setPendingSymptoms] = useState(null)
  const [latestResult, setLatestResult] = useState(null)
  const [classifying, setClassifying] = useState(false)

  const workerRef = useRef(null)
  const t = I18N[lang]

  const handleGoogleUser = (u) => {
    setUser(u)
    setRoute('dashboard')
  }

  const handleSignOut = () => {
    gSignOut()
    setUser(null)
    setLatestResult(null)
    setPendingSymptoms(null)
    setRoute('landing')
  }

  /* spin up the LSTM worker on mount */
  useEffect(() => {
    const worker = new Worker(new URL('./worker.js', import.meta.url), { type: 'module' })
    workerRef.current = worker

    worker.onmessage = ({ data: msg }) => {
      if (msg.type === 'progress') setLoadStage(msg.data.status)
      if (msg.type === 'training_progress') {
        setLoadStage('training')
        setTrainData(msg.data)
      }
      if (msg.type === 'loaded') setModelReady(true)
      if (msg.type === 'result') {
        setLatestResult(msg.data)
        setClassifying(false)
        setRoute('result')
      }
      if (msg.type === 'error') {
        setErrorMsg(msg.data)
        setClassifying(false)
      }
    }

    worker.postMessage({ type: 'load' })
    return () => worker.terminate()
  }, [])

  const handleAssessmentFinish = (symptoms) => {
    setPendingSymptoms(symptoms)
    setClassifying(true)
    workerRef.current?.postMessage({ type: 'classify', data: symptoms })
  }

  const handleSaveResult = () => {
    if (!latestResult) return
    const today = new Date().toISOString().slice(0, 10)
    const moodFromOptimism = pendingSymptoms?.optimism ?? 6
    const newEntry = {
      id: `r-${Date.now()}`,
      name: lang === 'id' ? 'Asesmen' : 'Check-in',
      date: today,
      result: latestResult.prediction,
      confidence: latestResult.confidence,
      mood: Math.min(10, Math.max(1, moodFromOptimism)),
    }
    setHistory((h) => [newEntry, ...h])
    setRoute('history')
  }

  const handleDeleteHistory = (id) => {
    setHistory((h) => h.filter((entry) => entry.id !== id))
  }

  if (route === 'landing') {
    return (
      <Landing
        t={t}
        lang={lang}
        setLang={setLang}
        onStart={() => setRoute(modelReady ? 'dashboard' : 'login')}
        onLogin={() => setRoute('login')}
      />
    )
  }
  if (route === 'login') {
    return (
      <Login
        t={t}
        lang={lang}
        onSignIn={() => setRoute('dashboard')}
        onGoogleUser={handleGoogleUser}
        onBack={() => setRoute('landing')}
      />
    )
  }

  /* For app routes, show the loading splash if the model is not ready yet AND
     the user is trying to do something that requires the model. We keep the
     dashboard navigable while it's still training so they can explore the UI. */
  const needsModelNow = (route === 'assessment' && classifying) || classifying
  const showLoading = needsModelNow && !modelReady

  return (
    <div
      style={{
        display: 'flex',
        height: '100vh',
        background: '#fff',
        fontFamily: "'Inter', system-ui, sans-serif",
        color: '#0F172A',
      }}
    >
      <Sidebar
        current={route}
        onNav={setRoute}
        t={t}
        lang={lang}
        setLang={setLang}
        user={user}
        onSignOut={handleSignOut}
      />
      <main
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          minWidth: 0,
          overflow: 'hidden',
        }}
      >
        {errorMsg && (
          <div
            style={{
              padding: '10px 32px',
              background: '#FEF2F2',
              color: '#991B1B',
              fontSize: 13,
              borderBottom: '1px solid #FECACA',
            }}
          >
            {errorMsg}
          </div>
        )}

        {showLoading ? (
          <Loading t={t} stage={loadStage} trainData={trainData} />
        ) : (
          <>
            {route === 'dashboard' && (
              <Dashboard
                t={t}
                lang={lang}
                history={history}
                modelReady={modelReady}
                trainData={trainData}
                onStart={() => setRoute('assessment')}
                onNav={setRoute}
              />
            )}
            {route === 'assessment' && (
              <Assessment
                t={t}
                lang={lang}
                modelReady={modelReady}
                onFinish={handleAssessmentFinish}
                onBack={() => setRoute('dashboard')}
              />
            )}
            {route === 'result' && latestResult && (
              <Result
                t={t}
                lang={lang}
                result={latestResult}
                symptoms={pendingSymptoms}
                trainData={trainData}
                onNewAssessment={() => setRoute('assessment')}
                onSave={handleSaveResult}
                onChat={() => setRoute('chat')}
              />
            )}
            {route === 'result' && !latestResult && (
              <EmptyState
                title={lang === 'id' ? 'Belum ada hasil' : 'No result yet'}
                sub={t.history_empty}
                cta={t.cta_new_assessment}
                onClick={() => setRoute('assessment')}
              />
            )}
            {route === 'history' && (
              <History
                t={t}
                lang={lang}
                history={history}
                onNewAssessment={() => setRoute('assessment')}
                onDelete={handleDeleteHistory}
              />
            )}
            {route === 'analytics' && <Analytics t={t} lang={lang} trainData={trainData} />}
            {route === 'chat' && <Chat t={t} lang={lang} />}
          </>
        )}
      </main>
    </div>
  )
}

function EmptyState({ title, sub, cta, onClick }) {
  return (
    <div
      style={{
        flex: 1,
        display: 'grid',
        placeItems: 'center',
        padding: 32,
        textAlign: 'center',
      }}
    >
      <div style={{ maxWidth: 380 }}>
        <div style={{ fontSize: 22, fontWeight: 600, letterSpacing: -0.4, marginBottom: 8 }}>
          {title}
        </div>
        <div style={{ fontSize: 13, color: '#64748B', marginBottom: 20, lineHeight: 1.55 }}>
          {sub}
        </div>
        <button
          onClick={onClick}
          style={{
            padding: '10px 18px',
            borderRadius: 10,
            border: 'none',
            background: 'linear-gradient(135deg, #7C3AED, #06B6D4)',
            color: '#fff',
            fontSize: 14,
            fontWeight: 500,
            cursor: 'pointer',
            fontFamily: 'inherit',
          }}
        >
          {cta}
        </button>
      </div>
    </div>
  )
}


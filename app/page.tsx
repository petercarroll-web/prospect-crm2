'use client'

import { useState } from 'react'

type Account = {
  name: string
  stage: string
}

function getStage(hasActivity: boolean, disposition: string) {
  if (disposition === 'influencer' || disposition === 'decision_maker') {
    return 'Meeting-worthy'
  }
  if (disposition === 'gatekeeper') {
    return 'Contacted (not DM)'
  }
  if (hasActivity) {
    return 'Reached out'
  }
  return 'New'
}

export default function Page() {
  const [accounts, setAccounts] = useState<Account[]>([])
  const [name, setName] = useState('')
  const [hasActivity, setHasActivity] = useState(false)
  const [disposition, setDisposition] = useState('none')

  const addAccount = () => {
    if (!name) return
    const stage = getStage(hasActivity, disposition)
    setAccounts([...accounts, { name, stage }])
    setName('')
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Prospect CRM</h1>

      <div style={{ marginBottom: 20 }}>
        <input
          placeholder="Account name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <label>
          <input
            type="checkbox"
            checked={hasActivity}
            onChange={(e) => setHasActivity(e.target.checked)}
          />
          Has Activity
        </label>
        <select onChange={(e) => setDisposition(e.target.value)}>
          <option value="none">None</option>
          <option value="no_answer">No Answer</option>
          <option value="gatekeeper">Gatekeeper</option>
          <option value="influencer">Influencer</option>
          <option value="decision_maker">Decision Maker</option>
        </select>
        <button onClick={addAccount}>Add</button>
      </div>

      <ul>
        {accounts.map((a, i) => (
          <li key={i}>
            {a.name} — {a.stage}
          </li>
        ))}
      </ul>
    </div>
  )
}

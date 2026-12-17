import { useState, useEffect } from 'react'

// Electron was added later so this can be packaged as a desktop .exe
// The React code below is unchanged from the previous version

function App() {
  // which page to show
  const [page, setPage] = useState('login')

  // who is logged in
  const [user, setUser] = useState(null)

  // list of passwords
  const [passwords, setPasswords] = useState([])

  // still loading data?
  const [loading, setLoading] = useState(true)

  // search text
  const [search, setSearch] = useState('')

  // is the add/edit form open
  const [showForm, setShowForm] = useState(false)

  // which password we are editing (null = new)
  const [editing, setEditing] = useState(null)

  // mobile menu open?
  const [menuOpen, setMenuOpen] = useState(false)

  // form data
  const [form, setForm] = useState({
    website: '',
    username: '',
    password: '',
    category: 'Social',
    notes: ''
  })

  // load data when app starts
  useEffect(() => {
    loadData()
  }, [])

  // loads the passwords (hardcoded for now)
  function loadData() {
    setPasswords([
      { entry_id: '1', website: 'Netflix', username: 'user@netflix.com', password: 'Netflix123!', notes: 'Family plan', category: 'Social' },
      { entry_id: '2', website: 'Gmail', username: 'user@gmail.com', password: 'GmailPass456', notes: 'Work email', category: 'Work' },
      { entry_id: '3', website: 'Amazon', username: 'user@amazon.com', password: 'Amazon789!', notes: 'Prime account', category: 'Shopping' }
    ])
    setLoading(false)
  }

  // login the user
  function login(username) {
    setUser({
      username: username,
      display_name: username.charAt(0).toUpperCase() + username.slice(1)
    })
    setPage('vault')
  }

  // log out
  function logout() {
    setUser(null)
    setPage('login')
  }

  // open form for new password
  function openAdd() {
    setEditing(null)
    setForm({ website: '', username: '', password: '', category: 'Social', notes: '' })
    setShowForm(true)
  }

  // open form to edit
  function openEdit(item) {
    setEditing(item)
    setForm({
      website: item.website,
      username: item.username,
      password: item.password,
      category: item.category,
      notes: item.notes || ''
    })
    setShowForm(true)
  }

  // save the form
  function saveForm(e) {
    e.preventDefault()
    if (!form.website || !form.username || !form.password) return

    if (editing) {
      // update existing
      setPasswords(passwords.map(p =>
        p.entry_id === editing.entry_id ? { ...form, entry_id: editing.entry_id } : p
      ))
    } else {
      // add new
      const newItem = { ...form, entry_id: String(Date.now()) }
      setPasswords([...passwords, newItem])
    }
    setShowForm(false)
  }

  // delete a password
  function deleteItem(id) {
    setPasswords(passwords.filter(p => p.entry_id !== id))
    setShowForm(false)
  }

  // make a random password
  function generatePassword() {
    const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%'
    let result = ''
    for (let i = 0; i < 12; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    setForm({ ...form, password: result })
  }

  // filter list by search
  const filtered = passwords.filter(p =>
    p.website.toLowerCase().includes(search.toLowerCase()) ||
    p.username.toLowerCase().includes(search.toLowerCase())
  )

  if (loading) {
    return <div className="loading">Loading...</div>
  }

  // login page
  if (page === 'login') {
    return (
      <div className="login-page">
        <div className="login-box">
          <img src="/gandalf.png" alt="Wizard" className="login-icon" />
          <h1>You Shall Not Pass</h1>
          <p>When even Sauron cannot get past the 2FA.</p>
          <form onSubmit={(e) => { e.preventDefault(); login(e.target.username.value) }}>
            <input name="username" placeholder="Username" required autoFocus />
            <input name="password" type="password" placeholder="Master password" />
            <button type="submit">Login</button>
          </form>
          <small>Prototype – any username works</small>
        </div>
      </div>
    )
  }

  // main app
  return (
    <div className="app">
      {/* sidebar */}
      <div className={`sidebar ${menuOpen ? 'open' : ''}`}>
        <h2>YSNP</h2>
        <button className={page === 'vault' ? 'active' : ''} onClick={() => { setPage('vault'); setMenuOpen(false); }}>
          Passwords
        </button>
        <button className={page === 'settings' ? 'active' : ''} onClick={() => { setPage('settings'); setMenuOpen(false); }}>
          Settings
        </button>
        <button className="logout" onClick={logout}>Logout</button>
      </div>

      <div className="main">
        <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? '✕' : '☰'} Menu
        </button>

        {page === 'settings' ? (
          <div className="settings">
            <h2>Settings</h2>
            <p><strong>Name:</strong> {user?.display_name}</p>
            <p><strong>Username:</strong> {user?.username}</p>
            <p><strong>Status:</strong> Prototype</p>
            <button onClick={logout}>Logout</button>
          </div>
        ) : (
          <div>
            <div className="top">
              <h2>My Passwords</h2>
              <div>
                <input
                  placeholder="Search..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                <button onClick={openAdd}>+ Add</button>
              </div>
            </div>

            <div className="list">
              {filtered.length === 0 && <p>No passwords found.</p>}
              {filtered.map(item => (
                <PasswordBox
                  key={item.entry_id}
                  item={item}
                  onEdit={() => openEdit(item)}
                  onDelete={() => deleteItem(item.entry_id)}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* popup form */}
      {showForm && (
        <div className="popup-bg" onClick={() => setShowForm(false)}>
          <div className="popup" onClick={e => e.stopPropagation()}>
            <h3>{editing ? 'Edit Password' : 'Add Password'}</h3>
            <form onSubmit={saveForm}>
              <label>Website</label>
              <input value={form.website} onChange={e => setForm({...form, website: e.target.value})} required />

              <label>Username</label>
              <input value={form.username} onChange={e => setForm({...form, username: e.target.value})} required />

              <label>Password</label>
              <div className="pass-row">
                <input value={form.password} onChange={e => setForm({...form, password: e.target.value})} required />
                <button type="button" onClick={generatePassword}>Generate</button>
              </div>

              <div className="form-buttons">
                {editing && <button type="button" className="danger" onClick={() => deleteItem(editing.entry_id)}>Delete</button>}
                <button type="button" onClick={() => setShowForm(false)}>Cancel</button>
                <button type="submit">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

// shows one password card
function PasswordBox({ item, onEdit, onDelete }) {
  const [show, setShow] = useState(false)

  function copy() {
    navigator.clipboard.writeText(item.password)
    alert('Password copied!')
  }

  return (
    <div className="password-box">
      <h3>{item.website}</h3>
      <p><strong>User:</strong> {item.username}</p>
      <p>
        <strong>Password:</strong> {show ? item.password : '••••••••'}
        <button onClick={() => setShow(!show)}>{show ? 'Hide' : 'Show'}</button>
        <button onClick={copy}>Copy</button>
      </p>
      <div>
        <button onClick={onEdit}>Edit</button>
        <button className="danger" onClick={onDelete}>Delete</button>
      </div>
    </div>
  )
}

export default App

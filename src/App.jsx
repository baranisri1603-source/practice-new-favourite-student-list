import { useContext } from 'react'
import { BrowserRouter, Link, NavLink, Route, Routes } from 'react-router-dom'
import { StudentContext } from './StudentContext.jsx'
import { students } from './data/students.js'
import './App.css'

function HeartIcon({ filled = false }) {
  return (
    <svg
      aria-hidden="true"
      className="heart-icon"
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
    >
      <path
        d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function StudentCard({ student, isFavourite, onAdd, onRemove }) {
  return (
    <article className="student-card">
      <div className={`student-avatar ${student.avatarColor}`} aria-hidden="true">
        {student.initials}
      </div>
      <div className="student-info">
        <h2>{student.name}</h2>
        <p>{student.course}</p>
        <span className="student-roll">Roll no. {student.rollNumber}</span>
      </div>
      {isFavourite ? (
        <button
          className="icon-button remove-button"
          type="button"
          onClick={() => onRemove(student.id)}
          aria-label={`Remove ${student.name} from favourites`}
          title="Remove from favourites"
        >
          <HeartIcon filled />
        </button>
      ) : (
        <button
          className={`favourite-button${isFavourite ? ' is-added' : ''}`}
          type="button"
          onClick={() => onAdd(student)}
          disabled={isFavourite}
        >
          <HeartIcon filled={isFavourite} />
          {isFavourite ? 'Added' : 'Add to favourite'}
        </button>
      )}
    </article>
  )
}

function AppLayout() {
  const { favourites, addFavourite, removeFavourite } = useContext(StudentContext)
  const favouriteIds = new Set(favourites.map((student) => student.id))

  return (
    <div className="app-shell">
      <header className="topbar">
        <Link className="brand" to="/" aria-label="Campus directory home">
          <span className="brand-mark">C</span>
          <span>campus<span className="brand-light">book</span></span>
        </Link>
        <nav className="main-nav" aria-label="Main navigation">
          <NavLink to="/" end>
            Students
          </NavLink>
          <NavLink to="/favourites">
            Favourites
            <span className="nav-count">{favourites.length}</span>
          </NavLink>
        </nav>
        <div className="profile-chip" aria-label="Campus directory">
          <span className="profile-dot" />
          <span>Student directory</span>
        </div>
      </header>

      <main>
        <Routes>
          <Route
            path="/"
            element={
              <StudentListPage
                favouriteIds={favouriteIds}
                onAdd={addFavourite}
              />
            }
          />
          <Route
            path="/favourites"
            element={
              <FavouritesPage
                favourites={favourites}
                onRemove={removeFavourite}
              />
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <footer className="site-footer">
        <span>Campusbook</span>
        <span>Made for your campus community</span>
      </footer>
    </div>
  )
}

function StudentListPage({ favouriteIds, onAdd }) {
  return (
    <>
      <section className="page-intro">
        <div className="eyebrow"><span /> YOUR CAMPUS, CONNECTED</div>
        <div className="intro-row">
          <div>
            <h1>Meet your <em>classmates.</em></h1>
            <p className="page-description">
              Discover the people learning alongside you. Save a few favourites
              to find them again.
            </p>
          </div>
          <div className="intro-stat">
            <span className="stat-number">{students.length.toString().padStart(2, '0')}</span>
            <span className="stat-label">students to discover</span>
          </div>
        </div>
      </section>

      <section className="directory-section" aria-labelledby="directory-title">
        <div className="section-heading">
          <div>
            <h2 id="directory-title">Student directory</h2>
            <p>A few friendly faces from around campus</p>
          </div>
          <span className="results-label">{students.length} students</span>
        </div>
        <div className="student-grid">
          {students.map((student) => (
            <StudentCard
              key={student.id}
              student={student}
              isFavourite={favouriteIds.has(student.id)}
              onAdd={onAdd}
            />
          ))}
        </div>
      </section>
    </>
  )
}

function FavouritesPage({ favourites, onRemove }) {
  return (
    <>
      <section className="page-intro favourites-intro">
        <div className="eyebrow"><span /> YOUR PERSONAL SHORTLIST</div>
        <div className="intro-row">
          <div>
            <h1>Your <em>favourites.</em></h1>
            <p className="page-description">
              The classmates you’ve saved, all in one place.
            </p>
          </div>
          <div className="intro-stat">
            <span className="stat-number">{favourites.length.toString().padStart(2, '0')}</span>
            <span className="stat-label">
              {favourites.length === 1 ? 'saved student' : 'saved students'}
            </span>
          </div>
        </div>
      </section>

      <section className="directory-section" aria-labelledby="favourites-title">
        <div className="section-heading">
          <div>
            <h2 id="favourites-title">Saved classmates</h2>
            <p>Your list is always up to date</p>
          </div>
          <span className="results-label">{favourites.length} saved</span>
        </div>
        {favourites.length > 0 ? (
          <div className="student-grid">
            {favourites.map((student) => (
              <StudentCard
                key={student.id}
                student={student}
                isFavourite
                onRemove={onRemove}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <span className="empty-heart"><HeartIcon /></span>
            <h3>No favourite students added yet</h3>
            <p>Save classmates from the student directory and they’ll show up here.</p>
            <Link className="browse-button" to="/">Browse students <span aria-hidden="true">→</span></Link>
          </div>
        )}
      </section>
    </>
  )
}

function NotFoundPage() {
  return (
    <section className="empty-state not-found">
      <h1>Page not found</h1>
      <p>That page doesn’t exist in this directory.</p>
      <Link className="browse-button" to="/">Back to students <span aria-hidden="true">→</span></Link>
    </section>
  )
}

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AppLayout />
    </BrowserRouter>
  )
}

export default App

import { useState } from 'react'
import { StudentContext } from './StudentContext.jsx'

export function StudentProvider({ children }) {
  const [favourites, setFavourites] = useState([])

  function addFavourite(student) {
    setFavourites((current) =>
      current.some((favourite) => favourite.id === student.id)
        ? current
        : [...current, student],
    )
  }

  function removeFavourite(studentId) {
    setFavourites((current) =>
      current.filter((student) => student.id !== studentId),
    )
  }

  return (
    <StudentContext.Provider
      value={{ favourites, addFavourite, removeFavourite }}
    >
      {children}
    </StudentContext.Provider>
  )
}

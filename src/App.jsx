import { useState } from 'react'

function App() {
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [fullName, setFullName] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    if (!firstName.trim() || !lastName.trim()) {
      setFullName('')
      return
    }

    setFullName(`${firstName} ${lastName}`)
  }

  function handleFirstNameChange(event) {
    setFirstName(event.target.value)
    setFullName('')
  }

  function handleLastNameChange(event) {
    setLastName(event.target.value)
    setFullName('')
  }

  return (
    <>
      <h1>Full Name Display</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="first-name">First Name:</label>
        <input
          id="first-name"
          name="firstName"
          type="text"
          value={firstName}
          onChange={handleFirstNameChange}
          required
        />
        <br />
        <label htmlFor="last-name">Last Name:</label>
        <input
          id="last-name"
          name="lastName"
          type="text"
          value={lastName}
          onChange={handleLastNameChange}
          required
        />
        <br />
        <button type="submit">Submit</button>
      </form>
      {fullName && <div>Full Name: {fullName}</div>}
    </>
  )
}

export default App

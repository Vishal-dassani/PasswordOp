import React, { useEffect } from 'react'
import { useState } from 'react'


const Manager = () => {
  const [form, setForm] = useState({ site: '', username: '', password: '' })
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    console.log(form)
  }

  const [passwordArray, setPasswordArray] = useState([])
  useEffect(() => {
    let passwords = (localStorage.getItem("passwords"))
    if (passwords){
      setPasswordArray(JSON.parse(passwords));

    }
  }, [])
  const savePassword = (e) => {
    console.log(form)
    e.preventDefault();
    setPasswordArray([...passwordArray,form]);
    localStorage.setItem("passwords", JSON.stringify([...passwordArray, form]));


  }
    




  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-purple-300 relative">
      {/* Background */}
      <div className="absolute inset-0 -z-10 h-full w-full bg-white [background:radial-gradient(125%_125%_at_50%_10%,#fff_40%,#63e_100%)]"></div>

      {/* Container */}
      <div className="max-w-3xl mx-auto py-12 px-4">
        {/* Header */}
        <h1 className="text-3xl font-bold text-purple-700 mb-8 text-center">Password Manager</h1>

        {/* Search Bar */}
        <div className="mb-6 flex justify-center">
          <input
            type="text"
            placeholder="Search passwords..."
            className="w-full max-w-xl px-4 py-2 border rounded-full shadow focus:outline-none focus:ring-2 focus:ring-purple-400"
          />
        </div>

        {/* Add Password Form */}
        <form className="bg-white rounded-lg shadow p-6 mb-8 flex flex-col gap-4">
          <div className="flex gap-4">
            <input
              value={form.site}
              onChange={handleChange}
              name='site'
              type="text"
              placeholder="Website"
              className="flex-1 px-3 py-2 border rounded focus:outline-none"
            />
            <input
              value={form.username}
              onChange={handleChange}
              name='username'
              type="text"
              placeholder="Username"
              className="flex-1 px-3 py-2 border rounded focus:outline-none"
            />
            <input
              value={form.password}
              onChange={handleChange}
              name='password'
              type="password"
              placeholder="Password"
              className="flex-1 px-3 py-2 border rounded focus:outline-none"
            />

          </div>
          <button
            type="submit"
            onClick={savePassword}
            className="bg-purple-600 text-white px-6 py-2 rounded hover:bg-purple-700 transition"
          >
            Add Password
          </button>
        </form>

        {/* Password List */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">Saved Passwords</h2>
          <ul className="divide-y">
            {/* Example item */}
            <li className="py-3 flex justify-between items-center">
              <div>
                <span className="font-medium">example.com</span>
                <span className="ml-2 text-gray-500">user@example.com</span>
              </div>
              <div className="flex gap-2">
                <button className="text-purple-600 hover:underline">Show</button>
                <button className="text-red-500 hover:underline">Delete</button>
              </div>
            </li>
            {/* Add more items here */}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Manager
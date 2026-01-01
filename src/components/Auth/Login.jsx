import React, { useState } from 'react'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const submitHandler = (e) => {
    e.preventDefault()
    console.log('email:', email)
    console.log('password:', password)
  }

  return (
    <div className="flex h-screen w-screen items-center justify-center">
      <div className="border-2 border-emerald-500 p-20 rounded-lg">
        <form
          onSubmit={submitHandler}
          className="flex flex-col items-center gap-5"
        >
          <input
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            placeholder="Enter your Email"
            className="
              w-64
              px-5 py-3
              rounded-full
              bg-transparent
              border border-emerald-600
              text-white text-center
              placeholder:text-gray-400
              outline-none
            "
          />

          <input
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            placeholder="Enter your Password"
            className="
              w-64
              px-5 py-3
              rounded-full
              bg-transparent
              border border-emerald-600
              text-white text-center
              placeholder:text-gray-400
              outline-none
            "
          />

          <button
            className="
              w-64
              py-3
              rounded-full
              bg-emerald-500
              text-black text-lg
              hover:bg-emerald-600
              transition
            "
          >
            Login
          </button>
        </form>
      </div>
    </div>
  )
}

export default Login

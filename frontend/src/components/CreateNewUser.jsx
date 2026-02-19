import React from 'react'
import { useForm } from 'react-hook-form'

const CreateNewUser = () => {
    const {register, error, reset, handleSubmit} = useForm()

    const userData = () => {}
  return (
    <div className="max-w-3xl mx-auto bg-[#ffffff] 
  mb-10 rounded-xl p-6 mt-7
  shadow-[0_4px_15px_rgba(249,115,22,0.3)]">

  <h2 className="text-2xl font-semibold mb-6">
    Create New User
  </h2>

  <form onSubmit={handleSubmit(userData)} className="space-y-4">

    {/* Name */}
    <div>
      <label className="block mb-1 font-medium">
        Full Name <span className="text-red-600">*</span>
      </label>
      <input
        {...register("name")}
        type="text"
        className="w-full border rounded-lg px-3 py-2 
        focus:ring-2 focus:ring-orange-400 outline-none"
        placeholder="Enter full name"
      />
    </div>

    {/* Email */}
    <div>
      <label className="block mb-1 font-medium">
        Email <span className="text-red-600">*</span>
      </label>
      <input
        {...register("email")}
        type="email"
        className="w-full border rounded-lg px-3 py-2 
        focus:ring-2 focus:ring-orange-400 outline-none"
        placeholder="Enter email address"
      />
    </div>

    {/* Password */}
    <div>
      <label className="block mb-1 font-medium">
        Password <span className="text-red-600">*</span>
      </label>
      <input
        {...register("password")}
        type="password"
        className="w-full border rounded-lg px-3 py-2 
        focus:ring-2 focus:ring-orange-400 outline-none"
        placeholder="Enter password"
      />
    </div>

    {/* Mobile */}
    <div>
      <label className="block mb-1 font-medium">
        Mobile Number <span className="text-red-600">*</span>
      </label>
      <input
        {...register("mobile")}
        type="text"
        inputMode="numeric"
        maxLength={10}
        className="w-full border rounded-lg px-3 py-2 
        focus:ring-2 focus:ring-orange-400 outline-none"
        placeholder="Enter 10 digit mobile number"
      />
    </div>

    {/* Submit */}
    <button
      type="submit"
      className="w-full bg-orange-500 text-white py-2 
      rounded-lg hover:bg-orange-600 transition">
      Create User
    </button>

  </form>
</div>

  )
}

export default CreateNewUser

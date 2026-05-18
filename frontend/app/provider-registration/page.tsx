"use client";

import { useState } from "react";

export default function ProviderRegistration() {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    email: "",
    phone: "",
    city: "",
    area: "",
    category: "",
    experience: "",
    skills: "",
    hourly_rate: "",
    availability: "Mon-Sat, 9AM-6PM",
  });

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    try {
      await fetch("http://localhost:8000/api/providers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          age: Number(formData.age),
          experience: Number(formData.experience),
          hourly_rate: Number(formData.hourly_rate),
        }),
      });
      alert("Provider registered successfully!");
    } catch (err) {
      alert("Error registering provider.");
    }
  };

  const handleChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 glass p-8 rounded-2xl">
        <div>
          <h2 className="text-center text-3xl font-extrabold text-white">Register as a Provider</h2>
          <p className="mt-2 text-center text-sm text-slate-400">Join the Antigravity Orchestration Network</p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="grid grid-cols-2 gap-4">
            <input required name="name" onChange={handleChange} placeholder="Full Name" className="bg-slate-800 p-3 rounded col-span-2" />
            <input required name="age" type="number" onChange={handleChange} placeholder="Age" className="bg-slate-800 p-3 rounded" />
            <input required name="experience" type="number" onChange={handleChange} placeholder="Years Exp" className="bg-slate-800 p-3 rounded" />
            <input required name="email" type="email" onChange={handleChange} placeholder="Email" className="bg-slate-800 p-3 rounded col-span-2" />
            <input required name="phone" type="tel" onChange={handleChange} placeholder="Phone" className="bg-slate-800 p-3 rounded col-span-2" />
            <input required name="city" onChange={handleChange} placeholder="City" className="bg-slate-800 p-3 rounded" />
            <input required name="area" onChange={handleChange} placeholder="Area" className="bg-slate-800 p-3 rounded" />
            <select required name="category" onChange={handleChange} className="bg-slate-800 p-3 rounded col-span-2">
              <option value="">Select Category</option>
              <option value="Plumber">Plumber</option>
              <option value="Electrician">Electrician</option>
              <option value="AC Technician">AC Technician</option>
              <option value="Cleaner">Cleaner</option>
              <option value="Tutor">Tutor</option>
              <option value="Physiotherapist">Physiotherapist</option>
            </select>
            <input required name="skills" onChange={handleChange} placeholder="Skills (comma separated)" className="bg-slate-800 p-3 rounded col-span-2" />
            <input required name="hourly_rate" type="number" onChange={handleChange} placeholder="Hourly Rate (PKR)" className="bg-slate-800 p-3 rounded col-span-2" />
          </div>
          <button type="submit" className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
            Register Provider
          </button>
        </form>
      </div>
    </div>
  );
}

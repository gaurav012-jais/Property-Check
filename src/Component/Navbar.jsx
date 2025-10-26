import React from 'react'


export default function Navbar({ onRefresh, setFilter, loading }){
return (
<nav className="bg-white shadow p-4">
<div className="max-w-6xl mx-auto flex items-center justify-between">
<div className="flex items-center gap-4">
<h1 className="text-xl font-bold">Property Listings</h1>
<small className="text-sm text-gray-500">React Skill Assessment</small>
</div>


<div className="flex items-center gap-3">
<input onChange={(e)=>setFilter(prev=>({...prev,q:e.target.value}))} placeholder="Search name or description" className="border rounded-md px-3 py-1" />
<select onChange={(e)=>setFilter(prev=>({...prev,type:e.target.value}))} className="border rounded-md px-2 py-1">
<option>All</option>
<option>Apartment</option>
<option>Villa</option>
<option>House</option>
</select>
<input onChange={(e)=>setFilter(prev=>({...prev,location:e.target.value}))} placeholder="Location" className="border rounded-md px-3 py-1" />
<button onClick={onRefresh} className="px-3 py-1 rounded-md bg-blue-600 text-white">
{ loading ? 'Loading...' : 'GET' }
</button>
</div>
</div>
</nav>
)
}
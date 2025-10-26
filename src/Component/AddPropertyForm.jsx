import React, { useState } from 'react'


const empty = { name:'', type:'Apartment', price:'', location:'', description:'', image:'' }


export default function AddPropertyForm({ onAdd }){
const [form, setForm] = useState(empty)
const [submitting, setSubmitting] = useState(false)


const submit = async (e) =>{
e.preventDefault()
// basic validation
if(!form.name || !form.price) return alert('Name and price required')
setSubmitting(true)
try{
const payload = { ...form, price: Number(form.price) }
await onAdd(payload)
setForm(empty)
}catch(e){ console.error(e) }
setSubmitting(false)
}


return (
<div className="card">
<h3 className="text-lg font-semibold mb-2">Add Property</h3>
<form onSubmit={submit} className="space-y-2">
<input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Name" className="w-full border rounded px-3 py-1" />
<select value={form.type} onChange={e=>setForm({...form,type:e.target.value})} className="w-full border rounded px-3 py-1">
<option>Apartment</option>
<option>Villa</option>
<option>House</option>
</select>
<input value={form.price} onChange={e=>setForm({...form,price:e.target.value})} placeholder="Price" className="w-full border rounded px-3 py-1" />
<input value={form.location} onChange={e=>setForm({...form,location:e.target.value})} placeholder="Location" className="w-full border rounded px-3 py-1" />
<input value={form.image} onChange={e=>setForm({...form,image:e.target.value})} placeholder="Image URL" className="w-full border rounded px-3 py-1" />
<textarea value={form.description} onChange={e=>setForm({...form,description:e.target.value})} placeholder="Description" className="w-full border rounded px-3 py-1" />
<button type="submit" disabled={submitting} className="w-full bg-green-600 text-white rounded py-2">
{submitting ? 'Adding...' : 'Add Property (POST)'}
</button>
</form>
</div>
)
}
import React, { useEffect, useState } from 'react'
import { getProperties, addProperty } from './api'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import Navbar from './Component/Navbar'
import PropertyList from './Component/PropertyList'
import AddPropertyForm from './Component/AddPropertyForm'
// import PropertyCard from './Component/PropertyCard'
import PropertyModal from './Component/PropertyModal'


export default function App(){
const [properties, setProperties] = useState([])
const [filter, setFilter] = useState({ q: '', type: 'All', location: '' })
const [selected, setSelected] = useState(null)
const [loading, setLoading] = useState(false)


const fetchAll = async () => {
  try {
    setLoading(true);
    const res = await getProperties();

    // ✅ handle array or object responses
    const data = Array.isArray(res.data)
      ? res.data
      : res.data.properties || [];

    setProperties(data);
  } catch (err) {
    toast.error('Failed to fetch properties');
  } finally {
    setLoading(false);
  }
};



useEffect(()=>{ fetchAll() }, [])


const handleAdd = async (data) => {
try{
const res = await addProperty(data)
setProperties(prev => [...prev, res.data])
toast.success('Property added')
}catch(e){ toast.error('Failed to add') }
}


const filtered = properties.filter(p => {
const matchesQ = filter.q === '' || p.name.toLowerCase().includes(filter.q.toLowerCase()) || p.description.toLowerCase().includes(filter.q.toLowerCase())
const matchesType = filter.type === 'All' || p.type === filter.type
const matchesLocation = filter.location === '' || p.location.toLowerCase().includes(filter.location.toLowerCase())
return matchesQ && matchesType && matchesLocation
})
return (
<div>
<Navbar onRefresh={fetchAll} setFilter={setFilter} loading={loading}/>
<main className="max-w-6xl mx-auto p-6">
<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
<section className="md:col-span-2">
<PropertyList properties={filtered} onSelect={setSelected}/>
</section>
<aside>
<AddPropertyForm onAdd={handleAdd} />
</aside>
</div>
</main>


{selected && <PropertyModal property={selected} onClose={()=>setSelected(null)} />}


<ToastContainer position="bottom-right" />
</div>
)
}
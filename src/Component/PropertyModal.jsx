import React from 'react'


export default function PropertyModal({ property, onClose }){
return (
<div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40">
<div className="bg-white rounded-2xl shadow-lg max-w-3xl w-full p-6 relative">
<button onClick={onClose} className="absolute top-3 right-3 px-3 py-1">Close</button>
<div className="grid md:grid-cols-2 gap-4">
<img src={property.image} alt={property.name} className="w-full h-64 object-cover rounded-lg" />
<div>
<h2 className="text-2xl font-bold">{property.name}</h2>
<p className="text-gray-600">{property.type} • {property.location}</p>
<div className="text-2xl font-semibold my-3">₹{property.price.toLocaleString()}</div>
<p>{property.description}</p>
</div>
</div>
</div>
</div>
)
}
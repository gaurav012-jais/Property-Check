import React from 'react'


export default function PropertyCard({ property, onView }){
return (
<div className="card flex gap-4 items-center">
<img src={property.image} alt={property.name} className="w-40 h-28 object-cover rounded-lg" />
<div className="flex-1">
<h2 className="text-lg font-semibold">{property.name}</h2>
<p className="text-sm text-gray-600">{property.type} • {property.location}</p>
<p className="mt-2 text-gray-700 line-clamp-3">{property.description}</p>
</div>
<div className="text-right">
<div className="text-xl font-bold">₹{property.price.toLocaleString()}</div>
<button onClick={onView} className="mt-3 px-3 py-1 border rounded-md">View</button>
</div>
</div>
)
}
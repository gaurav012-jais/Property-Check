import React from 'react'
import PropertyCard from './PropertyCard'


export default function PropertyList({ properties, onSelect }){
if(properties.length === 0)
     return 
     <div className="card">No properties found</div>


return (
<div className="space-y-4">
{properties.map(p => (
<PropertyCard key={p.id} property={p} onView={() => onSelect(p)} />
))}
</div>
)
}
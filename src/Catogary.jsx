import React from 'react'
function Catogary({finalcat,setcatname}){
   let cat=finalcat.map((v,i)=>{
    return(
      <li onClick={()=>setcatname(v.name)} key={i} className='bg-[#ccc] p-[7px] mx-[20px] mb-[10px] rounded-2xl text-center'>
             {v.name}      
      </li>
    )
   })
  return (
   <div>
    <h3 className='text-[20px] font-[500] p-[10px] '>catogary</h3>
    <ul>
       {cat}
    </ul>
    </div>
 )
}
export default Catogary;
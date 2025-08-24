import logo from './logo.svg';
import './App.css';
import Catogary from './Catogary';
import axios from 'axios';
import { useEffect, useState } from 'react';

function App() {
  let [finalcat,setfinalcat]=useState([])
  let [finalproduct,setfinalprocuct]=useState([])
  let [catname,setcatname]=useState('')


  let getCatogary=()=>{
    axios.get('https://dummyjson.com/products/categories')
    .then((res)=>res.data)
    .then((finalRes)=>{
      setfinalcat(finalRes)
  })
  }
  
  let getproducts=()=>{
    axios.get('https://dummyjson.com/products')
    .then((respons)=>respons.data)
    .then((finalp)=>{
      setfinalprocuct(finalp.products)
    })
  }
  useEffect(()=>{
    getCatogary();
    getproducts();
  },[])

  useEffect(()=>{
    if(catname !==''){
    axios.get(`https://dummyjson.com/products/category/${catname}`)
    .then((respons)=>respons.data)
    .then((finalp)=>{
      setfinalprocuct(finalp.products)
  })
    }
  },[catname])

let pitems=finalproduct.map((proV,index)=>{
  return(
    <Productitems key={index} pdata={proV}/>
  )
})

  return (
  <>
  <div className='py-[30px]'>
    <div className='max-w-[1320] mx-auto'>
      <h1 className='text-center text-[40px] mb-[5px] font-[500]'>our products</h1>
      <hr/>
      <div className='grid grid-cols-[20%_auto] gap-[20px]'>
        <div className='bg-blue-500'> 
         <Catogary finalcat={finalcat} setcatname={setcatname} />
         </div>
         <div>
          <div className='grid grid-cols-3 gap-4'>

             {pitems}
          </div>
         </div>
      </div> 
    </div>
  </div>
  </>
  );
}

export default App;


 function Productitems({pdata}){
  console.log(pdata);
  
  return (
     <div className='shadow-lg text-center pb-4'>
            <img src={pdata.thumbnail} className='w-[100%] h-[250px]'/>
            <hr/>
            <h3>{pdata.title}</h3>
            <b>{pdata.price}</b>
           </div>
  )
}


import React, { useEffect, useState } from 'react'
import FetchingImages from './FetchingImages';
import FetchingProducts from './FetchingProducts';

const App = () => {
  // let [images,setImages]=useState([]);
  // let [search,setSearch]=useState("popular");
  // function api(){
  //   fetch(`https://pixabay.com/api/?key=54120327-efc32166d10c962b019b24875&q=${search}&image_type=photo&pretty=true`)
  //   .then(res=>res.json())
  //   .then(data=>setImages(data.hits))
  //   .catch(console.log("check api"))
  // }
  // useEffect(()=>{
  //   api();
  // },[]);
// function getImages(){
// fetch(`https://pixabay.com/api/?key=54120327-efc32166d10c962b019b24875&q=${search}&image_type=photo&pretty=true`)
//     .then(res=>res.json())
//     .then(data=>setImages(data.hits))
//     .catch(console.log("check api"))
// }
// function enterKey(e){
//   if(e.key==="Enter")
//   api();
// }
  return (
    // <div>
    //   <div id="search-container">
    //     <h1>Image Gallery</h1>
    //   <input id="search" placeholder="Search image" 
    //   onChange={e=>setSearch(e.target.value)}
    //   onKeyDown={enterKey}></input>
    //   </div>
    //   {/* <button onClick={getImages}>Search</button> */}
    //   <br></br>
    //   {images.length===0?
    //    <h1>Images not found</h1>:
    //    <div id="imageConatiner">
    //     {images.map(image=><div id="img"><img src={image.webformatURL} alt={image.user}></img></div>)}
    //    </div>}
    // </div>
    // <FetchingImages/>
    <FetchingProducts/>
  )
}

export default App

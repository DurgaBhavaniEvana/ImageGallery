import React, { useEffect, useState } from 'react'
import ShimmerEffectCards from './ShimmerEffectCards';

const FetchingImages = () => {
    let [images,setImages]=useState([]);
    let [search,setSearch]=useState("nature");
    let [loading,setLoading]=useState(false);
    let [error,setError]=useState(false);
     let getImages= async()=>{
        try{
        setLoading(true);
        let api=await fetch(`https://pixabay.com/api/?key=54120327-efc32166d10c962b019b24875&q=${search}&image_type=photo&pretty=true`);
        let data=await api.json();
        setImages(data.hits);
        data.hits.length===0?setError(true):setError(false);
        }
        catch(err){
            console.log(err); 
        }
        finally{
            setLoading(false);
        }
    }
    useEffect(()=>{
       getImages();
    },[]);
    let enterKey=(e)=>{
        if(e.key==="Enter")
            getImages();
    }
  return (
    <div>
      <div id="search-container">
      <h1 id="title">Image Gallery</h1>
      <input id="search" placeholder="Search images...." 
      onChange={e=>setSearch(e.target.value)}
      onKeyDown={enterKey}></input>
      </div>
      <br></br>
      {loading && <ShimmerEffectCards/>}
      {error && <h3>Image Not Found</h3>}
       <div id="imageConatiner">
        {!loading&&images.map(image=><div id="img"><img src={image.webformatURL} alt={image.user}></img></div>)}
       </div>
    </div>
  )
}

export default FetchingImages;

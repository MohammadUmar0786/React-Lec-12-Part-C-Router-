import { useParams } from "react-router";
import { useState, useEffect } from "react";


export default function Github(){

    //const data  = useParams();
    const {name} = useParams(); // obj se value nikal li destructured krke.
    //console.log(data);  // To check value in console.
    
    // state-variable:
    const[profile,setProfile] = useState(null);


    // Async fn to do fetch operation
    async function fetchData(){
        const response = await fetch(`https://api.github.com/users/${name}`);
        const data = await response.json();
        setProfile(data);
    }

    // useEffect

    useEffect(()=>{
        fetchData()
    },[]);

    return(
        <>
        <h1>Welcome to github page</h1>
        {/*/* To display user data */}
        <div className="card">
            <img src={profile?.avatar_url}></img>
            <h1>{profile?.login}</h1>
            <a href={profile?.html_url}>Profile</a>
        </div>
        </>
    )
}
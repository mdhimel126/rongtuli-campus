import { useEffect,useState } from "react";
import api from "./services/api.js";

const App=()=>{

  const [message,setMessage]= useState("Connecting...");
  const [error,setError]=useState("");

  useEffect(()=>{
    const checkBackend=async()=>{

      try{
        const response= await api.get("/health");
        setMessage(response.data.message);
      }catch(error){

        setError("Backend connection failed");
      }
    };

    checkBackend();
  },[]);

  return(

    <div >
      <h1>Welcome to Rongtuli</h1>

      <p>Campus Club, Culture & Community Platform</p>

      <div>
        <h2>Backend connection</h2>

        <p>{error || message}</p>
      </div>
    </div>
  );

}

export default App;
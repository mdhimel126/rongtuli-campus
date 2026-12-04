import { useEffect,useState } from "react";
import api from "./services/api.js";
import AppRoutes from "../routes/AppRoutes.jsx";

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

  return <AppRoutes/>;

}

export default App;
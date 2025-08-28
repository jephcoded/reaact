import React,{useState} from "react";

export default function TapMe(){
    const [changeName, setChangeName] = useState(false);


    return(
        <div>
            <h1 className="text-3xl font-bold mb-4">
                {changeName ? "jephthah" : "trump donald"}
            </h1>
            <button
            className="px-4 py-2 rounded-lg bg-blue-500 text-white"
            onClick={() => setChangeName(!changeName)}
            
            >
                tap me

            </button>
            
        </div>
        
         
        
    )
}

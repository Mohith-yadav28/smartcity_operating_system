import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";



function SimplePage({title}: {title:string}){

  return(

    <div className="p-6">

      <h1 className="text-3xl font-bold">
        {title}
      </h1>

      <p className="mt-4 text-gray-600">
        {title} module is working successfully.
      </p>

    </div>

  )

}



function App(){

return(

<BrowserRouter>


<Routes>


<Route 
path="/" 
element={<Dashboard/>}
/>


<Route 
path="/traffic" 
element={<SimplePage title="Traffic Management"/>}
/>


<Route 
path="/water" 
element={<SimplePage title="Water Monitoring"/>}
/>


<Route 
path="/safety" 
element={<SimplePage title="Public Safety"/>}
/>


<Route 
path="/healthcare" 
element={<SimplePage title="Healthcare"/>}
/>


<Route 
path="/energy" 
element={<SimplePage title="Energy Management"/>}
/>


<Route 
path="/settings" 
element={<SimplePage title="Settings"/>}
/>


</Routes>


</BrowserRouter>

)

}


export default App;
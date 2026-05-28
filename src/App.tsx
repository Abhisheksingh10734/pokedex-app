import { useState } from "react"
import { Bottom } from "./components/Bottom"
import { Middle } from "./components/Middle"
import { Top } from "./components/Top"

function App() {

  const [pageVal, setPageVal] = useState(1)

 return (
  <div className="w-full h-screen bg-gray-700">
    <Top />
    <Middle currentVal={pageVal} setPageVal={setPageVal} />
    <Bottom currentVal={pageVal} setPageVal={setPageVal} />
  </div>
 )
}

export default App

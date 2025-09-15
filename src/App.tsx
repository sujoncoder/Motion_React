import Gaseter from "./components/Gaseter"
import LoaderCircle from "./components/LoaderCircle"
import Varient from "./components/Varient"

const App = () => {
  return (
    <div className="flex flex-col justify-center items-center">
      <LoaderCircle />
      <Varient />
      <Gaseter />
    </div>
  )
}

export default App
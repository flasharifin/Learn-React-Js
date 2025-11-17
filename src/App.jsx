import Header from "./components/header/Header.jsx"
import CoreConcepts from "./components/CoreConcepts.jsx";
import Examples from "./components/Examples.jsx";

function App() {

  return (
    // fragment modern sintaks
    <>
      <Header />
      <main>
        <CoreConcepts />
        <Examples />
      </main>
    </> // fragment modern sintaks
  );
}

export default App;
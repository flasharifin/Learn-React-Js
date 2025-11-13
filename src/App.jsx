import { useState } from "react";
import { CORE_CONCEPTS, EXAMPLES } from "./data.js";
import Header from "./components/header/Header.jsx"
import CoreConcepts from "./components/CoreConcept.jsx"
import TabButtos from "./components/TabButtons.jsx"

function App() {
  const [selectedTopic, setSelectedTopic] = useState();

  function handleSelect(selectedButton) {
    if (selectedButton == "state") {
      console.log("WIHI BENAR ", selectedButton);
    }
    setSelectedTopic(selectedButton);
    console.log(selectedTopic);
  }

  let tabContent = <p>Please select a topic above</p>
  if (selectedTopic) {
    tabContent = <div id="tab-content">
      <h3>{EXAMPLES[selectedTopic].title}</h3>
      <p>{EXAMPLES[selectedTopic].description}</p>
      <pre>
        <code>
          {EXAMPLES[selectedTopic].code}
        </code>
      </pre>
    </div>
  }

  return (
    <div>
      <Header />
      <main>
        <section id="core-concepts">
          <h2>Core Concepts</h2>
          <ul>
            {/* long version  */}
            {/* <CoreConcepts
              title={CORE_CONCEPTS[0].title}
              description={CORE_CONCEPTS[0].description}
              image={CORE_CONCEPTS[0].image}
            /> */}
            {/* short version  */}
            {/* <CoreConcepts {...CORE_CONCEPTS[1]} />
            <CoreConcepts {...CORE_CONCEPTS[2]} />
            <CoreConcepts {...CORE_CONCEPTS[3]} /> */}

            {/* dynamic version  */}
            {/* {CORE_CONCEPTS.map((conceptItem) => (
              <CoreConcepts key={conceptItem.title} {...conceptItem} />
            ))} */}

            {CORE_CONCEPTS.map(item => <CoreConcepts key={item.title} {...item} />)}

          </ul>
        </section>
        <section id="examples">
          <h2>Examples</h2>
          <menu>
            <TabButtos isSelected={selectedTopic === "components"} onSelect={() => handleSelect("components")}>Components</TabButtos>
            <TabButtos isSelected={selectedTopic === "jsx"} onSelect={() => handleSelect("jsx")}>JSX</TabButtos>
            <TabButtos isSelected={selectedTopic === "props"} onSelect={() => handleSelect("props")}>Props</TabButtos>
            <TabButtos isSelected={selectedTopic === "state"} onSelect={() => handleSelect("state")}>State</TabButtos>
          </menu>
          {/*  there is 3 way for rendering conditional content */}
          {/* number 1 using ternari operation */}
          {/* {!selectedTopic ?
            <p>"Please select a topic above"</p>
            :
            <div id="tab-content">
              <h3>{EXAMPLES[selectedTopic].title}</h3>
              <p>{EXAMPLES[selectedTopic].description}</p>
              <pre>
                <code>
                  {EXAMPLES[selectedTopic].code}
                </code>
              </pre>
            </div>} */}

          {/* number 2 */}
          {/* {!selectedTopic && <p>"Please select a topic above"</p>}
          {selectedTopic && 
               <div id="tab-content">
              <h3>{EXAMPLES[selectedTopic].title}</h3>
              <p>{EXAMPLES[selectedTopic].description}</p>
              <pre>
                <code>
                  {EXAMPLES[selectedTopic].code}
                </code>
              </pre>
            </div>} */}

          {/* number 3 using variable */}
          {tabContent}
        </section>
      </main>
    </div>
  );
}

export default App;
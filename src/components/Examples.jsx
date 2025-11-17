import TabButtons from "./TabButtons.jsx";
import { EXAMPLES } from "../data.js";
import { useState } from "react";
import Section from "./Section.jsx";
import Tabs from "./Tabs.jsx";


export default function Examples() {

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
        <Section id="examples">
            <h2>Examples</h2>
            {/* JSX code is a regular value and a must be wrap to component for return */}
            <Tabs 
            // BtnContainer="menu" // for build in component using string value """ for build custome componet using { } and you can use default props value
            btnContent={
                <>
                    <TabButtons isSelected={selectedTopic === "components"} onClick={() => handleSelect("components")}>Components</TabButtons>
                    <TabButtons isSelected={selectedTopic === "jsx"} onClick={() => handleSelect("jsx")}>JSX</TabButtons>
                    <TabButtons isSelected={selectedTopic === "props"} onClick={() => handleSelect("props")}>Props</TabButtons>
                    <TabButtons isSelected={selectedTopic === "state"} onClick={() => handleSelect("state")}>State</TabButtons>
                </>
            }>
                {tabContent}
            </Tabs>

            {/* <menu>
                <TabButtons isSelected={selectedTopic === "components"} onClick={() => handleSelect("components")}>Components</TabButtons>
                <TabButtons isSelected={selectedTopic === "jsx"} onClick={() => handleSelect("jsx")}>JSX</TabButtons>
                <TabButtons isSelected={selectedTopic === "props"} onClick={() => handleSelect("props")}>Props</TabButtons>
                <TabButtons isSelected={selectedTopic === "state"} onClick={() => handleSelect("state")}>State</TabButtons>
            </menu> */}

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
        </Section>
    );
}
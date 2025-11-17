import CoreConcept from "./CoreConcept.jsx";
import { CORE_CONCEPTS, EXAMPLES } from "../data.js";
export default function CoreConcepts() {
    return (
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

                {CORE_CONCEPTS.map(item => <CoreConcept key={item.title} {...item} />)}

            </ul>
        </section>
    );
}
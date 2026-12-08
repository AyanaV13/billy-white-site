import { useState } from 'react'

import Shows from './Components/Shows'
import MarqueeComp from './Components/MarqueeComp'
import Accordion from './Components/Accordion'
import Music from './Components/Music'
import Visuals from './Components/Visuals'
import Shop from './Components/Shop'
import Deep from './Components/Deep'
import Archive from './Components/Archive'

const sections = [
  { id: "music", title: "MUSIC", Content: Music },
  { id: "visuals", title: "VISUALS", Content: Visuals },
  { id: "tour", title: "TOUR", Content: Shows },
  { id: "shop", title: "SHOP", Content: Shop },
  { id: "deep", title: "100 DEEP", Content: Deep },
  { id: "archive", title: "ARCHIVE", Content: Archive },
];

function App() {
  const [openId, setOpenId] = useState("music");
  const toggle = (id) => setOpenId((current) => (current === id ? null : id));

  return (
    <>
      <MarqueeComp/>
      <nav className="accordion">
        {sections.map(({ id, title, Content }) => (
          <Accordion key={id} id={id} title={title} isOpen={openId === id} onToggle={toggle}>
            <Content />
          </Accordion>
        ))}
      </nav>    
    </>
  )
}

export default App

import "./styles.css"

export default function PageHead() {
  return (
    <header>
      <nav>
        <Padding />
        <a href="/">Home Page</a>
        <Padding />
        <a href="/projects">My Projects</a>
        <Padding />
        <a href="/contact">Contact Me</a>
        <Padding />
        <a href="/resume"> Resume </a>
        
      </nav>
    </header>
    )
}

function Padding(){
  return (
    <>{"\u00A0"}{"\u00A0"}{"\u00A0"}{"\u00A0"}{"\u00A0"}{"\u00A0"}{"\u00A0"}{"\u00A0"}{"\u00A0"}{"\u00A0"}{"\u00A0"}</>
  )
}
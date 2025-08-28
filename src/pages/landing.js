import "./styles.css"
import PageHead from "./pageHead";

export default function Landing() {
  return (
    <>

    <PageHead />


      <div style={{backgroundColor: "#a39fb6"}}>
        <div className="landing">
          <h1>Ethan Williams</h1>
              <p>
                <br></br> <br></br> <br></br> <br></br> <br></br> <br></br> <br></br> <br></br> <br></br> <br></br> <br></br> <br></br> <br></br> 
                <br></br> <br></br> <br></br> <br></br> <br></br> <br></br> <br></br> <br></br> <br></br> <br></br> <br></br>
                <br></br> <br></br> <br></br> <br></br> <br></br> <br></br> <br></br> <br></br> <br></br> <br></br> <br></br> <br></br> <br></br> 
                <br></br> <br></br> <br></br> <br></br> <br></br> <br></br> <br></br> <br></br> <br></br> <br></br> <br></br>
              </p>
              
            
            <p style={{ textAlign: "right" }}>
                <i>"a man's not a train... <Padding /> <Padding /> <Padding />  <br></br> and a train's.. not a man. <Padding /> <br></br> &mdash;Marty Robbins"</i>
            </p>
          </div>
        </div>
    </>
      
  );
}

function Padding(){
  return (
    <>{"\u00A0"}{"\u00A0"}{"\u00A0"}{"\u00A0"}{"\u00A0"}{"\u00A0"}{"\u00A0"}{"\u00A0"}{"\u00A0"}{"\u00A0"}{"\u00A0"}</>
  )
}
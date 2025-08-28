import PageHead from "./pageHead";
import "./styles.css"

export default function Projects() {
  return (
    <div>
      <PageHead />


      <div className="page">
        <div className="content">

          <div className="text-column">

            <h1>Thryscyte</h1>
            <p>Thryscyte is a videogame I have been developing alone in the Godot engine for the past few months, starting in December of 2024.  Thryscyte is a rogue-like action game with a similar content structure to Slay the Spire where
              the player starts in a certain room on a broader map and must progress along connections between rooms with different challenges and rewards in the map toward a final boss encounter, the completion of which marks
              victory in the game.  <br></br>The gameplay within these rooms is real-time action similar to Hades where a random assortment of enemies must be cleared to claim the room's reward and be allowed to pass to the next one.  
              What makes the game unique is the incorporation of deep character progression systems typically found in action RPGs like the Diablo and Path of Exile franchises.  There are random items that the player is expected
              to encounter and select from to put together a unique build for each run.  Item modifiers take many forms from usual, uninspired build-specific dps affixes like "deal an extra 20% base damage as lightning" all the way
              to playstyle-defining modifications like "your fire ailment ticks create seeking shard projectiles, but your fire ailment tick rate is reduced by 20%".  Another similarly important vector of character progression is 
              the Exile-like skill tree, which offers many of the same affixes that the items do alongside other unique options. <br></br> I also keep a devlog/substack where I detail my thoughts about videogames, design principals, 
              and how they are currently affecting whichever features I happen to be implementing.  You can find the latest post to this log <a href="/projects/logs/log1"> here </a>.
            </p>
          

            <h1> Thryscyte Wiki </h1>
            <p>

              The Thryscyte Wiki is a react website where I keep updated information about the function of user-facing features of the above mentioned Thrycyte videogame.  The impetus of the project was merely to come up with an
              idea I could use for an excuse to learn the technology and web development in general, but this ended up being a project that I think is well worth doing even just for the sake of making the game itself much more
              approachable.  

            </p>


          </div>



        </div>
      </div>



      
    </div>
  );
}
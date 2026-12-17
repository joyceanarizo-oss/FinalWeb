
import './Card.css'

function Card({ dragonballData }) {
  return (
    <div className="card-container">

      {dragonballData?.map((character, index) => (
        <div className="card" key={character.name + index}>

          {character.image ? (
            <img
              src={character.image}
              alt={character.name}
              loading="lazy"
            />
          ) : (
            <div className="no-image">
              No Image Available
            </div>
          )}

          <h2>{character.name}</h2>
          <p>{character.ki}</p>

        </div>
      ))}

    </div>
  )
}

export default Card

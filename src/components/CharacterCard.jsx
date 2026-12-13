import './CharacterCard.css';

export const CharacterCard = ({ character: { image, name, status, location } }) => (
  <div className="character-card">
    <div className="pic">
      <img src={image} alt={name} />
    </div>
    <div className="info">
      <h2>{name}</h2>
      <p className={status.toLowerCase()}>{status} - {location.name}</p>
    </div>
  </div>
);
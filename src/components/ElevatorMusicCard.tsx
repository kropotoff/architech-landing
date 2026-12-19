// Image: Elevator Music's link-preview image (elevator-music/public/assets/og-elevator-music.jpg), as WebP
import elevatorMusicImage from '../assets/elevator-music-card.webp';

const ELEVATOR_MUSIC_URL = 'https://elevatormusic.pt/';

const ElevatorMusicCard = () => (
  <a className="em-card" href={ELEVATOR_MUSIC_URL} target="_blank" rel="noopener">
    <img
      src={elevatorMusicImage}
      alt="Elevator Music logo, a unicorn skull over crossed bones, on a dark purple night photo"
      className="em-card-image"
      fetchPriority="low"
    />
    <span className="em-card-body">
      <span className="em-card-label">The collective · Co-founder</span>
      <span className="em-card-title">Elevator Music</span>
      <span className="em-card-text">
        An electronic music art collective in Lisbon. Small circle. Deep sound. Artistic freedom. True connection.
      </span>
      <span className="em-card-cta">Visit elevatormusic.pt →</span>
    </span>
  </a>
);

export default ElevatorMusicCard;

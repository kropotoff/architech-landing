import { Box, Typography } from '@mui/material';

// Venue names as crawlable text; add gigs without a video here too
const playedAt = [
  {
    region: 'Lisbon',
    venues: ['Village Underground', 'Goa Lisboa', 'Friday Night Pizza Party', 'Micro Music, LX Factory', 'Fábrica Braço de Prata'],
  },
  { region: 'Poland', venues: ['Skowronkowy Jarzmin', 'BawiŁąka, Bieszczady'] },
];

const AboutSection = () => (
  <Box id="about">
    <Typography
      component="h2"
      gutterBottom
      mt={4}
      sx={{
        fontFamily: "'Bebas Neue', sans-serif",
        fontSize: 'clamp(2.4rem, 8vw, 4.5rem)',
        letterSpacing: '0.08em',
        lineHeight: 1,
        color: '#f0eff5',
      }}
    >
      The Journey
    </Typography>
    <div className="about-text">
      ArchiTech is a Lisbon-based DJ and co-founder of Elevator Music, a collective dedicated to the art of the electronic music experience.
      <br /><br />
      Born in South America, raised between Europe and the African coast, and trained as a percussionist at conservatory, he has had rhythm shape his musical language from the beginning. Years behind drums and instruments eventually evolved into DJing, where that same rhythmic intuition drives his sets.
      <br /><br />
      His selections move deliberately. Deep house foundations, jazz-inflected grooves, and organic textures gradually unfold into hypnotic techno, melodic psychedelia, and tribal energy.
      <br /><br />
      The result is not a playlist but a narrative.
      <br /><br />
      He carries the same conviction whether he's playing underground gatherings and forest raves or stages like LX Factory, Goa Lisboa, Friday Night Pizza Party and Village Underground.
      <br /><br />
      Whether opening a dancefloor or guiding a room deep into the night, his sets build patiently, reward attention, and aim for something rare in club culture today.
      <br /><br />
      Immersion.
    </div>

    <h3 className="page-title">Played at</h3>
    <dl className="played-at">
      {playedAt.map(({ region, venues }) => (
        <div key={region} className="played-at-row">
          <dt>{region}</dt>
          <dd>{venues.join(' · ')}</dd>
        </div>
      ))}
    </dl>
  </Box>
);

export default AboutSection;
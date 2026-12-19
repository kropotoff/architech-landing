import { useEffect, useState, type ReactElement } from 'react';
import { Box, Button, IconButton, Tooltip } from '@mui/material';
import InstagramIcon from '@mui/icons-material/Instagram';
import SoundcloudIcon from '@mui/icons-material/CloudQueue';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import YouTubeIcon from '@mui/icons-material/YouTube';
import logo from '../assets/architech_logo.webp';
import profile2 from '../assets/profile2.webp';
import BookingModal from './BookingModal';

const socialLinks: { label: string; url: string; icon: ReactElement }[] = [
  { label: 'Instagram', url: 'https://www.instagram.com/architech.pt', icon: <InstagramIcon /> },
  { label: 'SoundCloud', url: 'https://soundcloud.com/andrei-kropotoff', icon: <SoundcloudIcon /> },
  // RA's own mark is just the letters, so text reads as RA and matches the outline icons
  { label: 'Resident Advisor', url: 'https://ra.co/dj/architech', icon: <span className="ra-icon" aria-hidden="true">RA</span> },
  { label: 'Elevator Music', url: 'https://www.youtube.com/@ElevatorMusicPT', icon: <YouTubeIcon /> },
  // url filled in after mount (see Hero), so the number stays out of the pre-rendered HTML
  { label: 'WhatsApp', url: '', icon: <WhatsAppIcon /> },
];

const Hero = () => {
  const [open, setOpen] = useState(false);
  // The WhatsApp link is set only in the browser after hydration, so the phone number isn't in the pre-rendered HTML
  const [whatsappUrl, setWhatsappUrl] = useState<string>();

  useEffect(() => {
    setWhatsappUrl(`https://wa.me/${import.meta.env.VITE_WHATSAPP_NUMBER}`);
  }, []);

  return (
    <Box textAlign="center" sx={{ mb: 5 }}>
      <div className="hero-card">
        <img src={profile2} alt="ArchiTech, DJ in Lisbon, under neon lights" className="hero-image" fetchPriority="high" />
        <span className="hero-overlay-gradient" />
        <span className="hero-overlay-vignette" />
        <span className="hero-top-glass" />
        <span className="hero-logo-mask" />
        <img src={logo} alt="ArchiTech DJ logo" className="hero-logo-overlay" fetchPriority="high" />
      </div>

      <Box className="hero-socials" display="flex" justifyContent="center" alignItems="center" gap={2} mt={3}>
        {socialLinks.map((s) => (
          <Tooltip key={s.label} title={s.label} arrow>
            <IconButton
              aria-label={s.label}
              size="large"
              component="a"
              href={s.label === 'WhatsApp' ? whatsappUrl : s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn"
            >
              {s.icon}
            </IconButton>
          </Tooltip>
        ))}
        <Button
          variant="contained"
          className="architech-btn"
          sx={{ fontWeight: 700, textTransform: 'none' }}
          onClick={() => setOpen(true)}
        >
          Book
        </Button>
        <Button
          variant="contained"
          href="https://drive.google.com/drive/folders/1jPb0WhksD9Btwt-cpz6Ass2CxJm35Dm1?usp=drive_link"
          target="_blank"
          rel="noopener noreferrer"
          className="architech-btn"
          sx={{ fontWeight: 700, textTransform: 'none' }}
        >
          Press Kit
        </Button>
      </Box>

      <BookingModal open={open} onClose={() => setOpen(false)} />
    </Box>
  );
};

export default Hero;



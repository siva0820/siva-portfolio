import { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Container,
  Box,
  Button,
  IconButton,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Typography,
  useScrollTrigger,
  useTheme,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';
import HomeRoundedIcon from '@mui/icons-material/HomeRounded';
import { motion } from 'framer-motion';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Selected Work', href: '#projects' },
  { label: 'Expertise', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

function scrollToSection(href) {
  const el = document.querySelector(href);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export default function Navbar({ mode, onToggleMode }) {
  const theme = useTheme();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const trigger = useScrollTrigger({ disableHysteresis: true, threshold: 10 });

  const handleNavClick = (href) => {
    setDrawerOpen(false);
    scrollToSection(href);
  };

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: trigger
          ? theme.palette.mode === 'dark'
            ? 'rgba(10, 14, 20, 0.8)'
            : 'rgba(255, 255, 255, 0.8)'
          : 'transparent',
        borderBottom: trigger ? `1px solid ${theme.palette.divider}` : '1px solid transparent',
        color: 'text.primary',
        transition: 'background-color 0.3s ease, border-color 0.3s ease',
      }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ py: 1 }}>
          <Typography
            component={motion.div}
            whileHover={{ scale: 1.05 }}
            variant="h6"
            sx={{
              flexGrow: 1,
              display: 'flex',
              alignItems: 'center',
              fontWeight: 800,
              letterSpacing: -0.5,
              cursor: 'pointer',
              background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
            onClick={() => scrollToSection('#top')}
          >
            <HomeRoundedIcon
              aria-hidden="true"
              sx={{
                mr: 0.75,
                fontSize: 22,
                color: 'primary.main',
                WebkitTextFillColor: theme.palette.primary.main,
              }}
            />
            Siva Nagendra Reddy
          </Typography>

          <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 1 }}>
            {NAV_LINKS.map((link) => (
              <Button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                sx={{ color: 'text.primary', fontWeight: 500 }}
              >
                {link.label}
              </Button>
            ))}
            <IconButton onClick={onToggleMode} sx={{ ml: 1 }} aria-label="toggle color mode">
              {mode === 'dark' ? <LightModeOutlinedIcon /> : <DarkModeOutlinedIcon />}
            </IconButton>
          </Box>

          <Box sx={{ display: { xs: 'flex', md: 'none' }, alignItems: 'center' }}>
            <IconButton onClick={onToggleMode} aria-label="toggle color mode">
              {mode === 'dark' ? <LightModeOutlinedIcon /> : <DarkModeOutlinedIcon />}
            </IconButton>
            <IconButton onClick={() => setDrawerOpen(true)} aria-label="open menu">
              <MenuIcon />
            </IconButton>
          </Box>
        </Toolbar>
      </Container>

      <Drawer anchor="right" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <Box sx={{ width: 240, pt: 2 }} role="presentation">
          <List>
            {NAV_LINKS.map((link) => (
              <ListItemButton key={link.href} onClick={() => handleNavClick(link.href)}>
                <ListItemText primary={link.label} />
              </ListItemButton>
            ))}
          </List>
        </Box>
      </Drawer>
    </AppBar>
  );
}

import { Box, Container, Typography, Button, Stack, IconButton, Paper, Chip } from '@mui/material';
import EmailRoundedIcon from '@mui/icons-material/EmailRounded';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import FlightTakeoffRoundedIcon from '@mui/icons-material/FlightTakeoffRounded';
import LaptopMacRoundedIcon from '@mui/icons-material/LaptopMacRounded';
import { motion } from 'framer-motion';

const SOCIALS = [
  { icon: LinkedInIcon, label: 'LinkedIn', href: 'https://www.linkedin.com/in/siva-nagendra-reddy-70800a177/' },
  { icon: GitHubIcon, label: 'GitHub', href: 'https://github.com/siva0820' },
];

const AVAILABILITY = [
  { icon: FlightTakeoffRoundedIcon, label: 'Open to Relocation' },
  { icon: LaptopMacRoundedIcon, label: 'Onsite / Hybrid / Remote' },
];

const EMAIL = 'sivanagendra0820@gmail.com';

export default function Contact() {
  return (
    <Box id="contact" sx={{ py: { xs: 8, md: 12 } }}>
      <Container maxWidth="md">
        <Paper
          component={motion.div}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          variant="outlined"
          sx={{
            p: { xs: 4, md: 8 },
            borderRadius: 4,
            textAlign: 'center',
          }}
        >
          <Typography variant="overline" color="primary" fontWeight={700}>
            Contact
          </Typography>
          <Typography variant="h3" fontWeight={800} sx={{ mb: 2 }}>
            Let's work together
          </Typography>
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ maxWidth: 480, mx: 'auto', mb: 2 }}
          >
            Open to senior frontend / full-stack roles in fintech and
            enterprise domains
          </Typography>

          <Stack direction="row" spacing={1.5} justifyContent="center" flexWrap="wrap" useFlexGap sx={{ mb: 4 }}>
            {AVAILABILITY.map((item) => {
              const Icon = item.icon;
              return (
                <Chip
                  key={item.label}
                  icon={<Icon />}
                  label={item.label}
                  variant="outlined"
                  sx={{ fontWeight: 600 }}
                />
              );
            })}
          </Stack>

          <Button
            variant="contained"
            size="large"
            href={`mailto:${EMAIL}`}
            startIcon={<EmailRoundedIcon />}
            sx={{ mb: 4 }}
          >
            {EMAIL}
          </Button>

          <Stack direction="row" spacing={2} justifyContent="center">
            {SOCIALS.map((social) => {
              const Icon = social.icon;
              return (
                <IconButton
                  key={social.label}
                  component="a"
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  sx={{
                    border: '1px solid',
                    borderColor: 'divider',
                    '&:hover': { color: 'primary.main', borderColor: 'primary.main' },
                  }}
                >
                  <Icon />
                </IconButton>
              );
            })}
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
}

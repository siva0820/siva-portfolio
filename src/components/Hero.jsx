import { useEffect, useState } from 'react';
import { Box, Container, Typography, Button, Stack, Chip, Grid } from '@mui/material';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import DownloadRoundedIcon from '@mui/icons-material/DownloadRounded';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';
import { motion } from 'framer-motion';
import { useTheme } from '@mui/material/styles';
import resumePdf from '../assets/resume.pdf';

const SPECIALIZATIONS = [
  'Senior React & TypeScript Engineer',
  'Real-Time UI Architecture',
  'High-Performance Data Grids',
  'Java & Spring Boot Delivery',
  'AI-Assisted Product Development',
];

const PROOF_POINTS = [
  { value: '12+', label: 'Years delivering enterprise software' },
  { value: 'Real-Time', label: 'Event-driven order workflows' },
  { value: '80%+', label: 'Automated test coverage maintained' },
];

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

function useTypewriter(words) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[wordIndex];
    const complete = text === word;
    const empty = text === '';
    const delay = complete && !deleting ? 1800 : empty && deleting ? 350 : deleting ? 34 : 58;

    const timer = setTimeout(() => {
      if (complete && !deleting) return setDeleting(true);
      if (empty && deleting) {
        setDeleting(false);
        setWordIndex((index) => (index + 1) % words.length);
        return;
      }
      setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1));
    }, delay);

    return () => clearTimeout(timer);
  }, [deleting, text, wordIndex, words]);

  return text;
}

export default function Hero() {
  const theme = useTheme();
  const typedText = useTypewriter(SPECIALIZATIONS);

  return (
    <Box
      id="top"
      sx={{
        minHeight: { xs: 'auto', md: 'calc(100vh - 72px)' },
        display: 'flex',
        alignItems: 'center',
        py: { xs: 7, md: 8 },
        background: theme.palette.mode === 'dark'
          ? 'radial-gradient(circle at 85% 20%, rgba(96,165,250,0.13), transparent 38%)'
          : 'radial-gradient(circle at 85% 20%, rgba(26,86,160,0.09), transparent 38%)',
      }}
    >
      <Container maxWidth="lg">
        <Stack component={motion.div} initial="hidden" animate="visible" transition={{ staggerChildren: 0.08 }} spacing={{ xs: 4, md: 5 }}>
          <Stack
            component={motion.div}
            variants={fadeUp}
            direction={{ xs: 'column', md: 'row' }}
            alignItems={{ xs: 'flex-start', md: 'center' }}
            justifyContent="space-between"
            spacing={2}
            sx={{ pt: { xs: 1.5, md: 2.5 } }}
          >
            <Chip
              icon={<FiberManualRecordIcon sx={{ fontSize: '10px !important', color: '#22c55e' }} />}
              label="Open to senior frontend and full-stack roles"
              variant="outlined"
              sx={{ fontWeight: 600, bgcolor: 'background.paper' }}
            />
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              <Button variant="contained" onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })} endIcon={<ArrowForwardRoundedIcon />}>
                Explore work
              </Button>
              <Button variant="outlined" href={resumePdf} download="Siva-Nagendra-Reddy-Resume.pdf" endIcon={<DownloadRoundedIcon />}>
                Download resume
              </Button>
            </Stack>
          </Stack>

          <Box sx={{ maxWidth: 930 }}>
            <Typography component={motion.p} variants={fadeUp} variant="overline" color="primary" fontWeight={800} sx={{ letterSpacing: 1.4 }}>
              Siva Nagendra Reddy · Senior Software Engineer
            </Typography>
            <Typography component={motion.h1} variants={fadeUp} sx={{ mt: 1.5, fontSize: { xs: '2.6rem', sm: '3.7rem', md: '4.45rem' }, lineHeight: 1.04, letterSpacing: '-0.045em', fontWeight: 800 }}>
              I build real-time, data-intensive products that stay fast at enterprise scale.
            </Typography>
            <Typography component={motion.p} variants={fadeUp} variant="h6" color="text.secondary" sx={{ mt: 2.5, maxWidth: 740, lineHeight: 1.65, fontWeight: 400 }}>
              Twelve years delivering React and Java platforms across asset management and healthcare, with a focus on frontend architecture, complex data workflows, and engineering quality.
            </Typography>
            <Stack component={motion.div} variants={fadeUp} direction={{ xs: 'column', sm: 'row' }} alignItems={{ xs: 'flex-start', sm: 'center' }} spacing={1.2} sx={{ mt: 3, minHeight: 40 }}>
              <Typography fontWeight={700}>Specialized in</Typography>
              <Typography color="primary" fontWeight={700} sx={{ display: 'flex', alignItems: 'center' }}>
                {typedText}
                <Box component={motion.span} animate={{ opacity: [1, 0] }} transition={{ duration: 0.75, repeat: Infinity, repeatType: 'reverse' }} sx={{ ml: 0.5, borderRight: '2px solid currentColor', height: '1.1em' }} />
              </Typography>
            </Stack>
          </Box>

          <Grid component={motion.div} variants={fadeUp} container spacing={2}>
            {PROOF_POINTS.map((point) => (
              <Grid item xs={12} sm={4} key={point.label}>
                <Box sx={{ py: 1.5, pl: 2.5, borderLeft: '3px solid', borderColor: 'primary.main' }}>
                  <Typography variant="h4" fontWeight={800}>{point.value}</Typography>
                  <Typography variant="body2" color="text.secondary">{point.label}</Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Stack>
      </Container>
    </Box>
  );
}

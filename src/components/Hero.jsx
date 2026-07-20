import { useEffect, useState } from 'react';
import { Box, Container, Typography, Button, Stack, Avatar, Chip } from '@mui/material';
import ArrowDownwardRoundedIcon from '@mui/icons-material/ArrowDownwardRounded';
import DownloadRoundedIcon from '@mui/icons-material/DownloadRounded';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';
import { motion } from 'framer-motion';
import { useTheme } from '@mui/material/styles';
import resumePdf from '../assets/resume.pdf';

const ROLES = [
  'Senior Frontend Developer',
  'React 19 · Next.js · TypeScript',
  'OMS / Fintech Specialist',
];

const TYPE_SPEED = 70;
const DELETE_SPEED = 40;
const PAUSE_AFTER_TYPED = 1600;
const PAUSE_AFTER_DELETED = 400;

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

function useTypewriter(words) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex % words.length];
    let delay;

    if (!isDeleting && text === currentWord) {
      delay = PAUSE_AFTER_TYPED;
    } else if (isDeleting && text === '') {
      delay = PAUSE_AFTER_DELETED;
    } else {
      delay = isDeleting ? DELETE_SPEED : TYPE_SPEED;
    }

    const timer = setTimeout(() => {
      if (!isDeleting && text === currentWord) {
        setIsDeleting(true);
        return;
      }
      if (isDeleting && text === '') {
        setIsDeleting(false);
        setWordIndex((i) => (i + 1) % words.length);
        return;
      }
      setText((prev) =>
        isDeleting ? currentWord.slice(0, prev.length - 1) : currentWord.slice(0, prev.length + 1)
      );
    }, delay);

    return () => clearTimeout(timer);
  }, [text, isDeleting, wordIndex, words]);

  return text;
}

export default function Hero() {
  const theme = useTheme();
  const typedText = useTypewriter(ROLES);

  return (
    <Box
      id="top"
      sx={{
        position: 'relative',
        minHeight: { xs: '90vh', md: '95vh' },
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        background:
          theme.palette.mode === 'dark'
            ? 'radial-gradient(circle at 20% 20%, rgba(96,165,250,0.12), transparent 55%), radial-gradient(circle at 80% 60%, rgba(167,139,250,0.10), transparent 50%)'
            : 'radial-gradient(circle at 20% 20%, rgba(26,86,160,0.08), transparent 55%), radial-gradient(circle at 80% 60%, rgba(124,58,237,0.06), transparent 50%)',
      }}
    >
      <Box
        component={motion.div}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: [0, -8, 0] }}
        transition={{
          opacity: { duration: 0.6, delay: 0.8 },
          y: { duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 0.8 },
        }}
        sx={{
          position: 'absolute',
          top: { xs: 20, md: 32 },
          right: { xs: 16, md: 48 },
        }}
      >
        <Chip
          icon={<FiberManualRecordIcon sx={{ fontSize: '10px !important', color: '#22c55e' }} />}
          label="Open to new opportunities"
          variant="outlined"
          sx={{
            fontWeight: 600,
            borderColor: 'divider',
            bgcolor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.02)',
            backdropFilter: 'blur(6px)',
          }}
        />
      </Box>

      <Container maxWidth="lg">
        <Stack
          component={motion.div}
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          alignItems="center"
          textAlign="center"
          spacing={3}
        >
          <Box
            component={motion.div}
            variants={fadeUp}
            animate={{
              scale: [1, 1.04, 1],
            }}
            transition={{
              scale: { duration: 2.4, repeat: Infinity, ease: 'easeInOut' },
            }}
          >
            <Avatar
              sx={{
                width: 120,
                height: 120,
                fontSize: 36,
                fontWeight: 700,
                bgcolor: 'primary.main',
                boxShadow: `0 0 0 6px ${theme.palette.mode === 'dark' ? 'rgba(96,165,250,0.15)' : 'rgba(26,86,160,0.1)'}`,
              }}
            >
              SNR
            </Avatar>
          </Box>

          <Typography
            component={motion.h1}
            variants={fadeUp}
            variant="h2"
            sx={{ fontWeight: 800, letterSpacing: -1 }}
          >
            Hi, I'm Siva Nagendra Reddy
          </Typography>

          <Typography
            component={motion.h2}
            variants={fadeUp}
            variant="h5"
            color="primary"
            sx={{
              fontWeight: 600,
              minHeight: { xs: 32, sm: 40 },
              display: 'flex',
              alignItems: 'center',
            }}
          >
            {typedText}
            <Box
              component={motion.span}
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.8, repeat: Infinity, repeatType: 'reverse' }}
              sx={{ ml: 0.5, borderRight: '2px solid currentColor', height: '1.1em' }}
            />
          </Typography>

          <Typography
            component={motion.p}
            variants={fadeUp}
            variant="body1"
            color="text.secondary"
            sx={{ maxWidth: 560 }}
          >
            12 years building data-intensive React apps for asset management and
            healthcare
          </Typography>

          <Stack
            component={motion.div}
            variants={fadeUp}
            direction={{ xs: 'column', sm: 'row' }}
            spacing={2}
            sx={{ pt: 1 }}
          >
            <Button
              variant="contained"
              size="large"
              onClick={() =>
                document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })
              }
              endIcon={<ArrowDownwardRoundedIcon />}
            >
              View Projects
            </Button>
            <Button
              variant="outlined"
              size="large"
              href={resumePdf}
              download="Siva-Nagendra-Reddy-Resume.pdf"
              endIcon={<DownloadRoundedIcon />}
            >
              Download Resume
            </Button>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}

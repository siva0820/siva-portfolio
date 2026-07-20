import { Box, Container, Grid, Typography, Paper, LinearProgress, Stack, Chip } from '@mui/material';
import { motion } from 'framer-motion';
import { styled } from '@mui/material/styles';

const SKILL_CATEGORIES = [
  {
    title: 'Frontend',
    level: 96,
    skills: [
      'React 19',
      'Next.js',
      'TypeScript',
      'Redux Toolkit',
      'Material UI 7',
      'AG Grid Enterprise',
      'Highcharts',
      'React Hook Form',
    ],
  },
  {
    title: 'Real-Time & Data',
    level: 92,
    skills: ['SSE / EventSource', 'WebSockets', 'Apache Kafka', 'Redis', 'Reselect'],
  },
  {
    title: 'Backend',
    level: 82,
    skills: ['Java 21', 'Spring Boot 3.x', 'Spring Security', 'Node.js', 'Express.js', 'NestJS'],
  },
  {
    title: 'Databases',
    level: 78,
    skills: ['PostgreSQL', 'Oracle', 'MySQL', 'MongoDB'],
  },
  {
    title: 'Testing & Quality',
    level: 85,
    skills: ['Jest', 'React Testing Library', 'Cypress', 'Selenium', 'JUnit', 'Mockito', 'SonarQube'],
  },
  {
    title: 'Build & DevOps',
    level: 72,
    skills: ['Webpack', 'Docker', 'Kubernetes', 'AWS', 'Azure', 'CI/CD'],
  },
  {
    title: 'AI Tools',
    level: 88,
    skills: ['GitHub Copilot', 'Claude (Sonnet & Haiku)', 'GPT Codex-Max', 'JWT / OAuth2'],
  },
];

const AnimatedBar = styled(LinearProgress)(({ theme }) => ({
  height: 8,
  borderRadius: 4,
  backgroundColor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)',
  '& .MuiLinearProgress-bar': {
    borderRadius: 4,
  },
}));

function CategoryBar({ level, delay }) {
  return (
    <Box
      component={motion.div}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.8, delay, ease: 'easeOut' }}
      sx={{ transformOrigin: 'left' }}
    >
      <AnimatedBar variant="determinate" value={level} />
    </Box>
  );
}

export default function Skills() {
  return (
    <Box id="skills" sx={{ py: { xs: 8, md: 12 } }}>
      <Container maxWidth="lg">
        <Box textAlign="center" sx={{ mb: 6 }}>
          <Typography variant="overline" color="primary" fontWeight={700}>
            Skills
          </Typography>
          <Typography variant="h3" fontWeight={800}>
            What I Work With
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 560, mx: 'auto', mt: 1 }}>
            Technologies and tools I use to bring products to life.
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {SKILL_CATEGORIES.map((category, ci) => (
            <Grid item xs={12} sm={6} md={4} key={category.title}>
              <Paper
                component={motion.div}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: (ci % 3) * 0.1 }}
                variant="outlined"
                sx={{ p: 3, height: '100%', borderRadius: 3 }}
              >
                <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.75 }}>
                  <Typography variant="h6" fontWeight={700}>
                    {category.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" fontWeight={600}>
                    {category.level}%
                  </Typography>
                </Stack>

                <Box sx={{ mb: 2.5 }}>
                  <CategoryBar level={category.level} delay={0.1} />
                </Box>

                <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                  {category.skills.map((skill) => (
                    <Chip key={skill} label={skill} size="small" variant="outlined" />
                  ))}
                </Stack>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

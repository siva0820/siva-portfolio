import {
  Box,
  Container,
  Grid,
  Typography,
  Card,
  CardContent,
  CardActions,
  Button,
  Chip,
  Stack,
} from '@mui/material';
import LaunchRoundedIcon from '@mui/icons-material/LaunchRounded';
import GitHubIcon from '@mui/icons-material/GitHub';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import { motion } from 'framer-motion';
import { useTheme } from '@mui/material/styles';

const PROJECTS = [
  {
    title: 'Real-Time Trade Blotter — OMS',
    description:
      'Production-grade Order Management System UI with live SSE streaming, AG Grid with custom cell renderers, Redux Toolkit state management, and Spring Boot microservices API.',
    caseStudy: {
      problem:
        'Trading desks need to monitor thousands of live orders without lag or manual refreshing — most in-house grids either poll constantly (wasting bandwidth, causing UI jank) or fall over once row counts climb into the tens of thousands.',
      approach:
        'Streams updates via Server-Sent Events instead of polling, backed by a Spring Boot microservice. Uses AG Grid Enterprise with virtual scrolling and custom cell renderers for row-level state highlighting, plus Redux Toolkit with memoized selectors so the whole grid never re-renders on every tick.',
      outcome:
        'Millisecond-latency live updates with zero polling overhead, smooth rendering of 30,000+ row datasets, and the same real-time architecture patterns (SSE, virtualized grids, normalized state) used in production OMS platforms.',
    },
    tech: [
      'React 19',
      'AG Grid',
      'Redux Toolkit',
      'MUI v6',
      'SSE/EventSource',
      'Spring Boot',
      'PostgreSQL',
      'Docker',
    ],
    liveUrl: 'https://trade-blotter-siva.vercel.app',
    githubUrl: 'https://github.com/siva0820/trade-blotter',
    highlight: true,
    badge: 'Featured — Fintech / OMS',
  },
  {
    title: 'CRM Help Desk Modernization',
    description:
      'Modernized a legacy CRM Help Desk into a React-based application for Optum / UHG — shared component libraries, Redux-Saga async state management, and Next.js SSR for CMS content.',
    tech: ['React', 'Redux-Saga', 'Next.js', 'Storybook', 'NestJS', 'Spring Boot', 'MongoDB', 'Azure'],
    company: 'Optum / UnitedHealth Group',
  },
  {
    title: 'Provider Search Experience',
    description:
      'Reusable provider search UI enabling members to search by location, specialty, and appointment availability, backed by Spring Boot microservices — supporting millions of enrolled members.',
    tech: ['React', 'Redux Toolkit', 'Material UI', 'TypeScript', 'Spring Boot', 'Microservices'],
    company: 'Optum / UnitedHealth Group',
  },
];

function ProjectActions({ project }) {
  if (!project.liveUrl && !project.githubUrl) {
    return (
      <CardActions sx={{ px: 0, pt: 2 }}>
        <Chip label={`Enterprise project — ${project.company}`} size="small" variant="outlined" />
      </CardActions>
    );
  }

  return (
    <CardActions sx={{ px: 0, pt: 2 }}>
      {project.liveUrl && (
        <Button
          variant="contained"
          size="small"
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          endIcon={<LaunchRoundedIcon />}
        >
          Live Demo
        </Button>
      )}
      {project.githubUrl && (
        <Button
          variant="outlined"
          size="small"
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          endIcon={<GitHubIcon />}
        >
          GitHub
        </Button>
      )}
    </CardActions>
  );
}

function FeaturedProjectCard({ project, index }) {
  const theme = useTheme();

  return (
    <Card
      component={motion.div}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.01, boxShadow: theme.shadows[8] }}
      variant="outlined"
      sx={{
        borderTop: `4px solid ${theme.palette.primary.main}`,
        p: { xs: 1, md: 2 },
      }}
    >
      <CardContent>
        <Chip
          icon={<StarRoundedIcon />}
          label={project.badge}
          color="primary"
          size="small"
          sx={{ mb: 2, fontWeight: 700 }}
        />
        <Typography variant="h5" fontWeight={800} gutterBottom>
          {project.title}
        </Typography>

        {project.caseStudy ? (
          <Stack spacing={2} sx={{ mb: 3, maxWidth: 760 }}>
            <Box>
              <Typography variant="overline" color="primary" fontWeight={700} sx={{ lineHeight: 1.6 }}>
                Problem
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.8 }}>
                {project.caseStudy.problem}
              </Typography>
            </Box>
            <Box>
              <Typography variant="overline" color="primary" fontWeight={700} sx={{ lineHeight: 1.6 }}>
                Approach
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.8 }}>
                {project.caseStudy.approach}
              </Typography>
            </Box>
            <Box>
              <Typography variant="overline" color="primary" fontWeight={700} sx={{ lineHeight: 1.6 }}>
                Outcome
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.8 }}>
                {project.caseStudy.outcome}
              </Typography>
            </Box>
          </Stack>
        ) : (
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ mb: 3, lineHeight: 1.8, maxWidth: 720 }}
          >
            {project.description}
          </Typography>
        )}

        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ mb: 1 }}>
          {project.tech.map((tag) => (
            <Chip key={tag} label={tag} size="small" variant="outlined" />
          ))}
        </Stack>
        <ProjectActions project={project} />
      </CardContent>
    </Card>
  );
}

function ProjectCard({ project, index }) {
  const theme = useTheme();

  return (
    <Card
      component={motion.div}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
      whileHover={{ scale: 1.02, boxShadow: theme.shadows[8] }}
      variant="outlined"
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <Typography variant="h6" fontWeight={700} gutterBottom>
          {project.title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2, lineHeight: 1.7 }}>
          {project.description}
        </Typography>
        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ mb: 1, mt: 'auto' }}>
          {project.tech.map((tag) => (
            <Chip key={tag} label={tag} size="small" variant="outlined" />
          ))}
        </Stack>
        <ProjectActions project={project} />
      </CardContent>
    </Card>
  );
}

export default function Projects() {
  const featuredProjects = PROJECTS.filter((p) => p.highlight);
  const otherProjects = PROJECTS.filter((p) => !p.highlight);

  return (
    <Box id="projects" sx={{ py: { xs: 8, md: 12 }, bgcolor: 'background.paper' }}>
      <Container maxWidth="lg">
        <Box textAlign="center" sx={{ mb: 6 }}>
          <Typography variant="overline" color="primary" fontWeight={700}>
            Portfolio
          </Typography>
          <Typography variant="h3" fontWeight={800}>
            Featured Projects
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 560, mx: 'auto', mt: 1 }}>
            A selection of projects I've designed, built, and shipped.
          </Typography>
        </Box>

        <Stack spacing={4} sx={{ mb: otherProjects.length ? 4 : 0 }}>
          {featuredProjects.map((project, i) => (
            <FeaturedProjectCard key={project.title} project={project} index={i} />
          ))}
        </Stack>

        {otherProjects.length > 0 && (
          <Grid container spacing={4}>
            {otherProjects.map((project, i) => (
              <Grid item xs={12} sm={6} md={4} key={project.title}>
                <ProjectCard project={project} index={i} />
              </Grid>
            ))}
          </Grid>
        )}
      </Container>
    </Box>
  );
}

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
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Divider,
} from '@mui/material';
import LaunchRoundedIcon from '@mui/icons-material/LaunchRounded';
import GitHubIcon from '@mui/icons-material/GitHub';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import ExpandMoreRoundedIcon from '@mui/icons-material/ExpandMoreRounded';
import { motion } from 'framer-motion';
import { useTheme } from '@mui/material/styles';

const PROJECTS = [
  {
    title: 'Real-Time Trade Blotter — OMS',
    description:
      'Independently designed and built to demonstrate production-inspired OMS patterns with representative static data, live SSE streaming, normalized state, and interactive grid workflows.',
    caseStudy: {
      problem:
        'Trading desks need to monitor changing orders without lag or manual refreshing. Polling-based interfaces waste bandwidth and can create unnecessary UI work as updates arrive.',
      approach:
        'Streams updates via Server-Sent Events instead of polling, backed by a Spring Boot microservice. Uses AG Grid Enterprise with virtual scrolling and custom cell renderers for row-level state highlighting, plus Redux Toolkit with memoized selectors so the whole grid never re-renders on every tick.',
      outcome:
        'A focused demonstration of incremental live updates using SSE and normalized-state patterns applied in enterprise OMS work. The public project currently uses a small representative static dataset rather than a performance benchmark.',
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
    badge: 'Personal Project · Production-Inspired OMS',
    proof: [
      { value: 'Static', label: 'Representative order data' },
      { value: 'SSE', label: 'Incremental live updates' },
      { value: '0', label: 'Polling required' },
    ],
  },
  {
    title: 'Next-Generation Order Management Platform',
    description:
      'Leading frontend delivery for a mission-critical asset-management platform, including real-time order workflows, high-volume AG Grid experiences, reusable UI architecture, and AI-assisted form capabilities.',
    tech: [
      'React 19',
      'TypeScript',
      'Redux Toolkit',
      'AG Grid Enterprise',
      'SSE',
      'Spring Boot',
      'Claude API',
      'Jest / RTL',
    ],
    company: 'Lord Abbett & Co. LLC',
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
      variant="outlined"
      sx={{
        borderTop: `4px solid ${theme.palette.primary.main}`,
        overflow: 'hidden',
      }}
    >
      <CardContent sx={{ p: { xs: 2.5, md: 3 }, '&:last-child': { pb: 0 } }}>
        <Grid container spacing={{ xs: 3, md: 5 }} alignItems="center">
          <Grid item xs={12} md={7}>
            <Chip icon={<StarRoundedIcon />} label={project.badge} color="primary" size="small" sx={{ mb: 1.5, fontWeight: 700 }} />
            <Typography variant="h4" fontWeight={800} gutterBottom>{project.title}</Typography>
            <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.7, maxWidth: 700 }}>{project.description}</Typography>
            <Stack direction="row" spacing={0.75} flexWrap="wrap" useFlexGap sx={{ mt: 2 }}>
              {project.tech.map((tag) => <Chip key={tag} label={tag} size="small" variant="outlined" />)}
            </Stack>
            <ProjectActions project={project} />
          </Grid>
          <Grid item xs={12} md={5}>
            <Stack spacing={1.25}>
              {project.proof.map((item) => (
                <Box key={item.label} sx={{ display: 'flex', alignItems: 'center', gap: 2, p: 1.5, borderRadius: 2, bgcolor: 'action.hover' }}>
                  <Typography variant="h5" color="primary" fontWeight={800} sx={{ minWidth: 58 }}>{item.value}</Typography>
                  <Typography variant="body2" color="text.secondary">{item.label}</Typography>
                </Box>
              ))}
              <Typography variant="caption" color="text.secondary">
                Public demo uses representative static data and contains no employer code or proprietary information.
              </Typography>
            </Stack>
          </Grid>
        </Grid>
      </CardContent>
      <Divider sx={{ mt: 2 }} />
      <Accordion disableGutters elevation={0} sx={{ '&::before': { display: 'none' } }}>
        <AccordionSummary expandIcon={<ExpandMoreRoundedIcon />} aria-controls={`${project.title}-details`} id={`${project.title}-summary`} sx={{ px: { xs: 2.5, md: 3 } }}>
          <Typography fontWeight={700}>Technical details: problem, approach, and outcome</Typography>
        </AccordionSummary>
        <AccordionDetails id={`${project.title}-details`} sx={{ px: { xs: 2.5, md: 3 }, pb: 3 }}>
          <Grid container spacing={3}>
            {Object.entries(project.caseStudy).map(([label, content]) => (
              <Grid item xs={12} md={4} key={label}>
                <Typography variant="overline" color="primary" fontWeight={800}>{label}</Typography>
                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.75 }}>{content}</Typography>
              </Grid>
            ))}
          </Grid>
        </AccordionDetails>
      </Accordion>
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
            Selected work and engineering decisions
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 560, mx: 'auto', mt: 1 }}>
            The problems, constraints, and technical choices behind products I have designed and delivered.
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

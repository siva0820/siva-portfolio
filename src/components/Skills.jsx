import { Box, Container, Grid, Typography, Paper, Stack, Chip } from '@mui/material';
import CodeRoundedIcon from '@mui/icons-material/CodeRounded';
import SyncAltRoundedIcon from '@mui/icons-material/SyncAltRounded';
import DnsRoundedIcon from '@mui/icons-material/DnsRounded';
import StorageRoundedIcon from '@mui/icons-material/StorageRounded';
import FactCheckRoundedIcon from '@mui/icons-material/FactCheckRounded';
import CloudQueueRoundedIcon from '@mui/icons-material/CloudQueueRounded';
import GroupsRoundedIcon from '@mui/icons-material/GroupsRounded';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import { motion } from 'framer-motion';

const EXPERTISE = [
  { title: 'Frontend Architecture', level: 'CORE', icon: CodeRoundedIcon, evidence: 'Enterprise React platforms and complex workflows.', skills: ['React 19', 'TypeScript', 'Next.js', 'Redux Toolkit'] },
  { title: 'Real-Time & Data', level: 'CORE', icon: SyncAltRoundedIcon, evidence: 'High-volume datasets and incremental live updates.', skills: ['AG Grid', 'SSE', 'WebSockets', 'Kafka'] },
  { title: 'Backend Engineering', level: 'PRODUCTION', icon: DnsRoundedIcon, evidence: 'Secure APIs and event-driven service integrations.', skills: ['Java 21', 'Spring Boot', 'Node.js', 'NestJS'] },
  { title: 'Data & Persistence', level: 'PRODUCTION', icon: StorageRoundedIcon, evidence: 'Relational and document data across enterprise systems.', skills: ['PostgreSQL', 'Oracle', 'MySQL', 'MongoDB'] },
  { title: 'AI-Assisted Engineering', level: 'APPLIED', icon: AutoAwesomeRoundedIcon, evidence: 'AI-assisted delivery and product-facing workflows.', skills: ['GitHub Copilot', 'Claude', 'OpenAI / Codex', 'AI Testing'] },
  { title: 'Quality Engineering', level: 'CORE', icon: FactCheckRoundedIcon, evidence: '80%+ coverage across unit and integration layers.', skills: ['Jest', 'RTL', 'Cypress', 'JUnit'] },
  { title: 'Cloud & Delivery', level: 'DELIVERY', icon: CloudQueueRoundedIcon, evidence: 'Build optimization and production cloud delivery.', skills: ['Docker', 'Kubernetes', 'AWS', 'Azure'] },
  { title: 'Technical Leadership', level: 'LEADERSHIP', icon: GroupsRoundedIcon, evidence: 'Architecture decisions, mentoring, and code quality.', skills: ['Architecture', 'Reviews', 'Mentoring', 'Agile'] },
];

export default function Skills() {
  return (
    <Box id="skills" sx={{ py: { xs: 8, md: 10 } }}>
      <Container maxWidth="xl">
        <Box sx={{ mb: 5, maxWidth: 720 }}>
          <Typography variant="overline" color="primary" fontWeight={700}>Technical expertise</Typography>
          <Typography variant="h3" fontWeight={800}>Skills backed by delivery experience</Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mt: 1.25 }}>
            A practical toolkit shaped by building, scaling, and supporting enterprise products.
          </Typography>
        </Box>
        <Grid container spacing={2}>
          {EXPERTISE.map((category, index) => {
            const Icon = category.icon;
            return (
              <Grid item xs={12} sm={6} md={3} key={category.title}>
                <Paper
                  component={motion.div}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -4 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: (index % 4) * 0.06 }}
                  variant="outlined"
                  sx={{
                    p: 2.25,
                    height: '100%',
                    minHeight: 230,
                    position: 'relative',
                    overflow: 'hidden',
                    transition: 'border-color .2s ease, box-shadow .2s ease',
                    '&::before': { content: '""', position: 'absolute', inset: '0 0 auto', height: 4, bgcolor: 'primary.main' },
                    '&:hover': { borderColor: 'primary.main', boxShadow: 4 },
                  }}
                >
                  <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 1.5 }}>
                    <Box sx={{ width: 38, height: 38, borderRadius: 2, display: 'grid', placeItems: 'center', bgcolor: 'action.hover', color: 'primary.main' }}>
                      <Icon fontSize="small" />
                    </Box>
                    <Chip label={category.level} size="small" color="primary" variant="outlined" sx={{ height: 22, fontSize: 10, fontWeight: 800 }} />
                  </Stack>
                  <Typography variant="subtitle1" fontWeight={800}>{category.title}</Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75, mb: 1.75, lineHeight: 1.55 }}>{category.evidence}</Typography>
                  <Stack direction="row" spacing={0.75} flexWrap="wrap" useFlexGap>
                    {category.skills.map((skill) => <Chip key={skill} label={skill} size="small" variant="outlined" sx={{ height: 24, fontSize: 11 }} />)}
                  </Stack>
                </Paper>
              </Grid>
            );
          })}
        </Grid>
      </Container>
    </Box>
  );
}

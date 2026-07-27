import { Box, Container, Grid, Typography, Paper, Stack } from '@mui/material';
import WorkHistoryOutlinedIcon from '@mui/icons-material/WorkHistoryOutlined';
import SpeedOutlinedIcon from '@mui/icons-material/SpeedOutlined';
import TableRowsOutlinedIcon from '@mui/icons-material/TableRowsOutlined';
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined';
import { motion } from 'framer-motion';

const STATS = [
  { icon: WorkHistoryOutlinedIcon, label: 'Years Experience', value: '12+' },
  { icon: SpeedOutlinedIcon, label: 'Performance Gain (AG Grid)', value: '400%' },
  { icon: TableRowsOutlinedIcon, label: 'Rows Optimized', value: '30K+' },
  { icon: VerifiedOutlinedIcon, label: 'Test Coverage', value: '80%+' },
];

export default function About() {
  return (
    <Box id="about" sx={{ py: { xs: 8, md: 12 } }}>
      <Container maxWidth="lg">
        <Grid container spacing={6} alignItems="center">
          <Grid item xs={12} md={6}>
            <Box
              component={motion.div}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
            >
              <Typography variant="overline" color="primary" fontWeight={700}>
                About Me
              </Typography>
              <Typography variant="h3" fontWeight={800} sx={{ mb: 3 }}>
                12 years shipping mission-critical fintech &amp; healthcare UIs
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 2, lineHeight: 1.8 }}>
                I'm a Senior Frontend Developer with 12 years of experience designing
                and building large-scale, data-intensive web applications across asset
                management and healthcare. I specialize in React 19, Next.js,
                TypeScript, and Redux Toolkit, with deep expertise architecting
                real-time UIs using Server-Sent Events and WebSockets, and
                high-performance data grids (AG Grid Enterprise) handling 30,000+ row
                datasets.
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.8 }}>
                I build reusable component libraries and design systems with Material
                UI and Storybook, backed by strong testing practices (Jest, RTL,
                Cypress), and integrate AI tooling like GitHub Copilot and the
                Anthropic Claude API to accelerate delivery. I enjoy owning complex UI
                features end-to-end, mentoring engineers, and driving frontend
                architecture decisions in Agile teams.
              </Typography>
            </Box>
          </Grid>

          <Grid item xs={12} md={6}>
            <Grid container spacing={2}>
              {STATS.map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <Grid item xs={6} key={stat.label}>
                    <Paper
                      component={motion.div}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.5, delay: i * 0.1 }}
                      whileHover={{ y: -4 }}
                      variant="outlined"
                      sx={{
                        p: 3,
                        height: '100%',
                        borderRadius: 3,
                        textAlign: 'center',
                      }}
                    >
                      <Stack alignItems="center" spacing={1}>
                        <Icon color="primary" fontSize="large" />
                        <Typography variant="h4" fontWeight={800}>
                          {stat.value}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {stat.label}
                        </Typography>
                      </Stack>
                    </Paper>
                  </Grid>
                );
              })}
            </Grid>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

import { Box, Container, Grid, Typography, Paper, Stack } from '@mui/material';
import WorkHistoryOutlinedIcon from '@mui/icons-material/WorkHistoryOutlined';
import RocketLaunchOutlinedIcon from '@mui/icons-material/RocketLaunchOutlined';
import EmojiEventsOutlinedIcon from '@mui/icons-material/EmojiEventsOutlined';
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined';
import { motion } from 'framer-motion';

const STATS = [
  { icon: WorkHistoryOutlinedIcon, label: 'Years Experience', value: '3+' },
  { icon: RocketLaunchOutlinedIcon, label: 'Projects Shipped', value: '20+' },
  { icon: EmojiEventsOutlinedIcon, label: 'Hackathons Won', value: '4' },
  { icon: GroupsOutlinedIcon, label: 'Happy Clients', value: '15+' },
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
                Turning ideas into reliable software
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 2, lineHeight: 1.8 }}>
                I'm a full-stack developer who enjoys the entire lifecycle of building
                products — from sketching UI flows to designing APIs and shipping to
                production. I care deeply about clean architecture, performance, and
                creating interfaces that feel effortless to use.
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.8 }}>
                Outside of work, I contribute to open-source projects, explore new
                frameworks, and mentor upcoming developers in my community.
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

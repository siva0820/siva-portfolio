import { Box, Container, Typography, Stack, Chip } from '@mui/material';
import WorkOutlineRoundedIcon from '@mui/icons-material/WorkOutlineRounded';
import SchoolRoundedIcon from '@mui/icons-material/SchoolRounded';
import ArrowRightRoundedIcon from '@mui/icons-material/ArrowRightRounded';
import { motion } from 'framer-motion';

const EXPERIENCE = [
  {
    company: 'Lord Abbett & Co. LLC',
    role: 'Senior Software Engineer (Sr. React Full-Stack Developer)',
    period: 'Jan 2021 – Present',
    type: 'current',
    highlights: [
      'Led frontend development of a next-gen order management platform (React 19 / TypeScript) used by hundreds of internal users daily',
      'Built a real-time Trade Blotter with AG Grid Enterprise + SSE — millisecond update latency across 10,000+ daily live events',
      'Improved responsiveness for high-volume AG Grid workflows through virtualization, memoized selectors, and optimized cell rendering',
      'Migrated legacy Redux to Redux Toolkit, cutting boilerplate ~50%, plus memoized selectors (Reselect) for derived state',
      'Embedded the Anthropic Claude Sonnet API for AI-driven form pre-fill and recommendation logic',
      'Improved bundle size ~35% via code splitting and Webpack optimization; maintained 80%+ test coverage (Jest, RTL, JUnit, Mockito)',
      'Mentored engineers and led code reviews focused on TypeScript type safety and React performance',
    ],
  },
  {
    company: 'Optum / UnitedHealth Group',
    role: 'Senior Full-Stack Developer',
    period: 'Apr 2014 – Dec 2020',
    type: 'past',
    highlights: [
      'Built reusable provider search UI (location, specialty, availability) supporting millions of enrolled members',
      'Led modernization of a legacy CRM Help Desk to React, Redux-Saga, and Next.js SSR with shared component libraries',
      'Built REST microservices with NestJS/Express.js/MongoDB and Spring Boot/Hibernate/MySQL; integrated Azure App Service and APIM',
      'Contributed to drug pricing and pharmacy help desk platforms; managed production deployments and stakeholder validation',
      'Organized internal technical sessions on React patterns and frontend coding standards',
    ],
  },
  {
    company: 'JNTU Kakinada, India',
    role: 'Bachelor of Technology — Computer Science & Engineering',
    period: '2013',
    type: 'education',
  },
];

const TYPE_CONFIG = {
  current: { icon: WorkOutlineRoundedIcon, dotColor: 'primary.main', badge: 'Current' },
  past: { icon: WorkOutlineRoundedIcon, dotColor: 'text.disabled', badge: null },
  education: { icon: SchoolRoundedIcon, dotColor: 'secondary.main', badge: null },
};

function TimelineDot({ type }) {
  const config = TYPE_CONFIG[type] ?? TYPE_CONFIG.past;
  const Icon = config.icon;
  const isCurrent = type === 'current';

  return (
    <Box sx={{ position: 'absolute', left: { xs: -37, sm: -41 }, top: 0 }}>
      {isCurrent && (
        <Box
          component={motion.div}
          animate={{ scale: [1, 1.6], opacity: [0.5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
          sx={{
            position: 'absolute',
            inset: 0,
            borderRadius: '50%',
            bgcolor: 'primary.main',
          }}
        />
      )}
      <Box
        sx={{
          position: 'relative',
          width: 36,
          height: 36,
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          bgcolor: config.dotColor,
          boxShadow: 2,
        }}
      >
        <Icon fontSize="small" sx={{ color: '#fff' }} />
      </Box>
    </Box>
  );
}

export default function Experience() {
  return (
    <Box id="experience" sx={{ py: { xs: 8, md: 12 }, bgcolor: 'background.paper' }}>
      <Container maxWidth="md">
        <Box textAlign="center" sx={{ mb: 6 }}>
          <Typography variant="overline" color="primary" fontWeight={700}>
            Career
          </Typography>
          <Typography variant="h3" fontWeight={800}>
            Enterprise delivery and technical leadership
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 560, mx: 'auto', mt: 1 }}>
            Building mission-critical products, improving engineering systems, and helping teams ship with confidence.
          </Typography>
        </Box>

        <Box sx={{ position: 'relative', pl: { xs: 5, sm: 6 } }}>
          <Box
            sx={{
              position: 'absolute',
              left: { xs: 18, sm: 22 },
              top: 8,
              bottom: 8,
              width: '2px',
              bgcolor: 'divider',
            }}
          />

          <Stack spacing={5}>
            {EXPERIENCE.map((item, i) => (
              <Box
                key={item.company + item.period}
                component={motion.div}
                initial={{ opacity: 0, x: -60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: i * 0.15, ease: 'easeOut' }}
                sx={{ position: 'relative' }}
              >
                <TimelineDot type={item.type} />

                <Stack direction="row" alignItems="center" spacing={1.5} flexWrap="wrap">
                  <Typography variant="caption" color="primary" fontWeight={700}>
                    {item.period}
                  </Typography>
                  {TYPE_CONFIG[item.type]?.badge && (
                    <Chip
                      label={TYPE_CONFIG[item.type].badge}
                      size="small"
                      color="primary"
                      sx={{ height: 20, fontSize: 11, fontWeight: 700 }}
                    />
                  )}
                </Stack>

                <Typography variant="h6" fontWeight={700}>
                  {item.role}
                </Typography>
                <Typography variant="subtitle2" color="text.secondary" sx={{ mb: item.highlights ? 1.5 : 0 }}>
                  {item.company}
                </Typography>

                {item.highlights && (
                  <Stack spacing={0.75}>
                    {item.highlights.map((point) => (
                      <Stack key={point} direction="row" spacing={0.5} alignItems="flex-start">
                        <ArrowRightRoundedIcon fontSize="small" color="primary" sx={{ mt: '-1px' }} />
                        <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                          {point}
                        </Typography>
                      </Stack>
                    ))}
                  </Stack>
                )}
              </Box>
            ))}
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}

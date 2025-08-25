import React, { useRef } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,
  LinearProgress,
  Chip,
  Avatar,
} from '@mui/material';
import {
  Code,
  Storage,
  Language,
  Palette,
  Settings,
  PhoneAndroid,
} from '@mui/icons-material';
import { motion, useInView } from 'framer-motion';

interface Skill {
  name: string;
  level: number;
}

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: Skill[];
  color: string;
}

const Skills: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.3 });

  const skillCategories: SkillCategory[] = [
    {
      title: 'Frontend',
      icon: <Code />,
      color: '#2196F3',
      skills: [
        { name: 'React', level: 90 },
        { name: 'TypeScript', level: 85 },
        { name: 'Material-UI', level: 88 },
        { name: 'Next.js', level: 82 },
      ],
    },
    {
      title: 'Backend',
      icon: <Settings />,
      color: '#4CAF50',
      skills: [
        { name: 'Node.js', level: 80 },
        { name: 'Python', level: 75 },
        { name: 'Express.js', level: 78 },
        { name: 'FastAPI', level: 70 },
      ],
    },
    {
      title: 'Database',
      icon: <Storage />,
      color: '#9C27B0',
      skills: [
        { name: 'PostgreSQL', level: 80 },
        { name: 'MongoDB', level: 75 },
        { name: 'Redis', level: 70 },
        { name: 'Prisma', level: 72 },
      ],
    },
    {
      title: 'Tools & DevOps',
      icon: <Language />,
      color: '#FF9800',
      skills: [
        { name: 'Git', level: 85 },
        { name: 'Docker', level: 75 },
        { name: 'AWS', level: 70 },
        { name: 'Vercel', level: 80 },
      ],
    },
    {
      title: 'Mobile',
      icon: <PhoneAndroid />,
      color: '#E91E63',
      skills: [
        { name: 'React Native', level: 75 },
        { name: 'Flutter', level: 65 },
        { name: 'Expo', level: 78 },
        { name: 'PWA', level: 70 },
      ],
    },
    {
      title: 'Design',
      icon: <Palette />,
      color: '#F44336',
      skills: [
        { name: 'Figma', level: 80 },
        { name: 'UI/UX', level: 75 },
        { name: 'Photoshop', level: 70 },
        { name: 'Framer', level: 68 },
      ],
    },
  ];

  return (
    <Box id="skills" className="section-padding" sx={{ backgroundColor: 'grey.50' }}>
      <Container maxWidth="lg">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Typography
              variant="h3"
              component="h2"
              sx={{ fontWeight: 'bold', mb: 2, color: 'text.primary' }}
            >
              Skills & Technologies
            </Typography>
            <Box
              sx={{
                width: 80,
                height: 4,
                backgroundColor: 'primary.main',
                mx: 'auto',
                mb: 3,
              }}
            />
            <Typography variant="h6" color="text.secondary" sx={{ maxWidth: '600px', mx: 'auto' }}>
              Here are the technologies and tools I work with to bring ideas to life
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {skillCategories.map((category, categoryIndex) => (
              <Grid item xs={12} md={6} lg={4} key={category.title}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
                >
                  <Paper
                    elevation={3}
                    sx={{
                      p: 3,
                      height: '100%',
                      borderRadius: 2,
                      '&:hover': {
                        transform: 'translateY(-4px)',
                        transition: 'transform 0.3s ease',
                        boxShadow: (theme) => theme.shadows[8],
                      },
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                      <Avatar
                        sx={{
                          backgroundColor: category.color,
                          mr: 2,
                          width: 50,
                          height: 50,
                        }}
                      >
                        {category.icon}
                      </Avatar>
                      <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
                        {category.title}
                      </Typography>
                    </Box>

                    <Box sx={{ space: 3 }}>
                      {category.skills.map((skill, skillIndex) => (
                        <Box key={skill.name} sx={{ mb: 2.5 }}>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                            <Typography variant="body1" sx={{ fontWeight: 500 }}>
                              {skill.name}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              {skill.level}%
                            </Typography>
                          </Box>
                          <LinearProgress
                            variant="determinate"
                            value={isInView ? skill.level : 0}
                            sx={{
                              height: 8,
                              borderRadius: 4,
                              backgroundColor: 'grey.200',
                              '& .MuiLinearProgress-bar': {
                                backgroundColor: category.color,
                                borderRadius: 4,
                                transition: 'transform 1s ease-out',
                                transitionDelay: `${categoryIndex * 0.1 + skillIndex * 0.1}s`,
                              },
                            }}
                          />
                        </Box>
                      ))}
                    </Box>
                  </Paper>
                </motion.div>
              </Grid>
            ))}
          </Grid>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <Box sx={{ mt: 8 }}>
              <Paper
                elevation={3}
                sx={{
                  p: 4,
                  textAlign: 'center',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  borderRadius: 2,
                }}
              >
                <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 2 }}>
                  Always Learning
                </Typography>
                <Typography variant="h6" sx={{ opacity: 0.9, maxWidth: '600px', mx: 'auto' }}>
                  Technology evolves rapidly, and I'm committed to staying current with the latest 
                  trends and best practices in web development.
                </Typography>
              </Paper>
            </Box>
          </motion.div>
        </motion.div>
      </Container>
    </Box>
  );
};

export default Skills;
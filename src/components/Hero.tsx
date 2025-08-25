import React from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  IconButton,
  Stack,
} from '@mui/material';
import {
  ArrowDownward,
  GitHub,
  LinkedIn,
  Email,
} from '@mui/icons-material';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <Box
      id="home"
      className="hero-background"
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        color: 'white',
        position: 'relative',
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Typography
                variant="h2"
                component="h1"
                sx={{
                  fontWeight: 'bold',
                  mb: 3,
                  fontSize: { xs: '2.5rem', sm: '3.5rem', md: '4rem' },
                }}
              >
                Hi, I'm{' '}
                <Box component="span" sx={{ color: '#FFD700' }}>
                 Brandon
                </Box>
              </Typography>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <Typography
                variant="h5"
                sx={{
                  mb: 4,
                  maxWidth: '600px',
                  mx: 'auto',
                  opacity: 0.9,
                  fontSize: { xs: '1.2rem', sm: '1.5rem' },
                }}
              >
                A passionate{' '}
                <Box component="span" sx={{ fontWeight: 'bold', color: '#FFD700' }}>
                  Full Stack Developer
                </Box>{' '}
                crafting beautiful and functional web experiences
              </Typography>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={2}
                justifyContent="center"
                sx={{ mb: 6 }}
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    variant="contained"
                    size="large"
                    onClick={() => scrollToSection('#projects')}
                    sx={{
                      backgroundColor: '#FFD700',
                      color: '#1976d2',
                      fontWeight: 'bold',
                      px: 4,
                      py: 1.5,
                      borderRadius: '25px',
                      '&:hover': {
                        backgroundColor: '#FFC107',
                        boxShadow: '0 8px 20px rgba(255, 215, 0, 0.3)',
                      },
                    }}
                  >
                    View My Work
                  </Button>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    variant="outlined"
                    size="large"
                    onClick={() => scrollToSection('#contact')}
                    sx={{
                      color: 'white',
                      borderColor: 'white',
                      fontWeight: 'bold',
                      px: 4,
                      py: 1.5,
                      borderRadius: '25px',
                      '&:hover': {
                        backgroundColor: 'rgba(255, 255, 255, 0.1)',
                        borderColor: 'white',
                      },
                    }}
                  >
                    Get In Touch
                  </Button>
                </motion.div>
              </Stack>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <Stack direction="row" spacing={2} justifyContent="center" sx={{ mb: 6 }}>
                <motion.div
                  whileHover={{ scale: 1.2, y: -2 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <IconButton
                    component="a"
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{
                      color: 'white',
                      '&:hover': { color: '#FFD700' },
                    }}
                  >
                    <GitHub fontSize="large" />
                  </IconButton>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.2, y: -2 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <IconButton
                    component="a"
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{
                      color: 'white',
                      '&:hover': { color: '#FFD700' },
                    }}
                  >
                    <LinkedIn fontSize="large" />
                  </IconButton>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.2, y: -2 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <IconButton
                    component="a"
                    href="mailto:your.email@example.com"
                    sx={{
                      color: 'white',
                      '&:hover': { color: '#FFD700' },
                    }}
                  >
                    <Email fontSize="large" />
                  </IconButton>
                </motion.div>
              </Stack>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1 }}
            >
              <Box
                onClick={() => scrollToSection('#about')}
                sx={{
                  cursor: 'pointer',
                  display: 'inline-block',
                  animation: 'bounce 2s infinite',
                  '@keyframes bounce': {
                    '0%, 20%, 50%, 80%, 100%': {
                      transform: 'translateY(0)',
                    },
                    '40%': {
                      transform: 'translateY(-10px)',
                    },
                    '60%': {
                      transform: 'translateY(-5px)',
                    },
                  },
                }}
              >
                <ArrowDownward fontSize="large" sx={{ opacity: 0.7 }} />
              </Box>
            </motion.div>
          </motion.div>
        </Box>
      </Container>
    </Box>
  );
};

export default Hero;
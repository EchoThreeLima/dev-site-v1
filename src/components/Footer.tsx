import React from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  IconButton,
  Button,
  Divider,
  Stack,
} from '@mui/material';
import {
  Favorite,
  KeyboardArrowUp,
  GitHub,
  LinkedIn,
  Email,
} from '@mui/icons-material';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const quickLinks = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Skills' },
    { href: '#projects', label: 'Projects' },
    { href: '#contact', label: 'Contact' },
  ];

  const socialLinks = [
    { 
      icon: <GitHub />, 
      url: 'https://github.com', 
      label: 'GitHub',
      color: '#333' 
    },
    { 
      icon: <LinkedIn />, 
      url: 'https://linkedin.com', 
      label: 'LinkedIn',
      color: '#0077B5' 
    },
    { 
      icon: <Email />, 
      url: 'mailto:your.email@example.com', 
      label: 'Email',
      color: '#EA4335' 
    },
  ];

  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: 'grey.900',
        color: 'white',
        py: 6,
      }}
    >
      <Container maxWidth="lg">
        {/* Main Footer Content */}
        <Grid container spacing={4} sx={{ mb: 4 }}>
          {/* Brand Section */}
          <Grid item xs={12} md={6}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 2 }}>
                Your Name
              </Typography>
              <Typography variant="body1" sx={{ mb: 3, maxWidth: '400px', opacity: 0.8 }}>
                Passionate full-stack developer creating innovative solutions 
                and beautiful user experiences. Let's build something amazing together.
              </Typography>
              <Stack direction="row" spacing={1}>
                {socialLinks.map((link) => (
                  <motion.div
                    key={link.label}
                    whileHover={{ scale: 1.2, y: -2 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <IconButton
                      component="a"
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      sx={{
                        color: 'white',
                        backgroundColor: 'rgba(255, 255, 255, 0.1)',
                        '&:hover': {
                          backgroundColor: link.color,
                          color: 'white',
                        },
                      }}
                      aria-label={link.label}
                    >
                      {link.icon}
                    </IconButton>
                  </motion.div>
                ))}
              </Stack>
            </motion.div>
          </Grid>

          {/* Quick Links */}
          <Grid item xs={12} sm={6} md={3}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
                Quick Links
              </Typography>
              <Stack spacing={1}>
                {quickLinks.map((link) => (
                  <Button
                    key={link.href}
                    onClick={() => scrollToSection(link.href)}
                    sx={{
                      justifyContent: 'flex-start',
                      color: 'rgba(255, 255, 255, 0.7)',
                      textTransform: 'none',
                      p: 0,
                      minWidth: 'auto',
                      '&:hover': {
                        color: 'white',
                        backgroundColor: 'transparent',
                      },
                    }}
                  >
                    {link.label}
                  </Button>
                ))}
              </Stack>
            </motion.div>
          </Grid>

          {/* Contact Info */}
          <Grid item xs={12} sm={6} md={3}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
                Get In Touch
              </Typography>
              <Stack spacing={1} sx={{ opacity: 0.7 }}>
                <Typography variant="body2">
                  your.email@example.com
                </Typography>
                <Typography variant="body2">
                  +1 (555) 123-4567
                </Typography>
                <Typography variant="body2">
                  Your City, State
                </Typography>
              </Stack>
            </motion.div>
          </Grid>
        </Grid>

        <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.1)', mb: 3 }} />

        {/* Bottom Section */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', opacity: 0.7 }}>
              <Typography variant="body2">
                Made with
              </Typography>
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity, repeatDelay: 2 }}
              >
                <Favorite sx={{ mx: 1, color: '#ff4757', fontSize: '1rem' }} />
              </motion.div>
              <Typography variant="body2">
                using React & Material-UI
              </Typography>
            </Box>
          </motion.div>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <Typography variant="body2" sx={{ opacity: 0.7 }}>
                © {new Date().getFullYear()} Your Name. All rights reserved.
              </Typography>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <IconButton
                onClick={scrollToTop}
                sx={{
                  backgroundColor: 'primary.main',
                  color: 'white',
                  '&:hover': {
                    backgroundColor: 'primary.dark',
                  },
                }}
                aria-label="Scroll to top"
              >
                <KeyboardArrowUp />
              </IconButton>
            </motion.div>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
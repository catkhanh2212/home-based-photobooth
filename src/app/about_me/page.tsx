'use client'

import React from 'react'
import Navbar from '../components/Navbar'
import { Box } from '@mui/material'
import Story from './components/Story'
import Purpose from './components/Purpose'
import Promise from './components/Promise'
import { motion } from 'framer-motion'

function About() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Navbar />

      <motion.div
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <Story />
      </motion.div>


      <motion.div
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <Purpose />
      </motion.div>

      
      <motion.div
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <Promise />
      </motion.div>
    </Box>
  )
}

export default About
'use client'

import { Box, IconButton } from '@mui/material'
import React, { useState } from 'react'

import Navbar from '../components/Navbar'
import Image from 'next/image'
import Template from './components/Template/Template'
import { ArrowLeft, ArrowRight } from '@mui/icons-material'
import { AnimatePresence, motion } from 'framer-motion'
import Camera from './components/Camera/Camera'
import FilterSelca from './components/Filter/Filter'
import Export from './components/Export/Export'

function Selca() {
  const [step, setStep] = useState(0)
  const [direction, setDirection] = useState(0)

  const handleNext = () => {
    if (step < 3) {
      setDirection(1)
      setStep(step + 1)
    }
  }


  const handlePrev = () => {
    if (step > 0) {
      setDirection(-1)
      setStep(step - 1)
    }
  }

  const variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.4 },
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -300 : 300,
      opacity: 0,
      transition: { duration: 0.4 },
    }),
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Navbar />
      <Box sx={{ position: 'relative', flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
        {/* Nút Prev */}
        {step > 0 && (
          <IconButton
            onClick={handlePrev}
            sx={{
              position: 'absolute', left: 16, zIndex: 10, backgroundColor: '#1C352D',
              '&:hover': { backgroundColor: '#1F4529'}
            }}
          >
            <ArrowLeft sx={{ fontSize: '36px', color: '#FFB4B4' }} />
          </IconButton>
        )}

        {/* Nút Next */}
        {step < 3 && (
          <IconButton
            onClick={handleNext}
            sx={{
              position: 'absolute', right: 16, zIndex: 10, backgroundColor: '#1C352D',
              '&:hover': { backgroundColor: '#1F4529' }
            }}
          >
            <ArrowRight sx={{ fontSize: '36px', color: '#FFB4B4' }} />
          </IconButton>
        )}

        {/* Slide */}
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={step}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            style={{ position: 'absolute', width: '100%' }}
          >
            {step === 0 ? <Template /> : step === 1 ? <Camera /> : step === 2 ? <FilterSelca /> : <Export />}
          </motion.div>
        </AnimatePresence>


        <Box sx={{ position: 'absolute', bottom: 0, left: 0 }}>
          <Image src='/mascot.png' alt='mascot' width={180} height={270} />
        </Box>
      </Box>

    </Box>
  )
}

export default Selca
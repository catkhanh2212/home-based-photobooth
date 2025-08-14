import { Box } from '@mui/material'
import React from 'react'
import Navbar from './Navbar'
import Greeting from './HomePage/Greeting'

function MainContent() {
  return (
    <Box sx={{height: '100%', overflowY: 'auto'}}>
        <Navbar />
        <Greeting />
    </Box>
  )
}

export default MainContent
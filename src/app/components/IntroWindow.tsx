import { Box, Typography } from '@mui/material'
import Image from 'next/image'
import React from 'react'

function IntroWindow() {
  return (
    <Box sx={{display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%'}}>
        <Typography sx={{ fontFamily: 'Bubblegum Sans, cursive', fontSize: '180px', fontWeight: 'bold', color: '#557C55'}}>
            Selcatsu
        </Typography>

        <Image src='/logo.png' width={250} height={250} alt='logo' />
    </Box>
  )
}

export default IntroWindow
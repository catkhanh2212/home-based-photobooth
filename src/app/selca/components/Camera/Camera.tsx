'use client'

import { CameraAlt } from '@mui/icons-material'
import { Box, IconButton, Typography } from '@mui/material'
import React, { useRef } from 'react'
import Webcam from 'react-webcam'

import Image from 'next/image'
import { useSelcaStore } from '@/app/store/selcaStore'
import SelcaGrid from './SelcaGrid'
import { useTemplateStore } from '@/app/store/templateStore'

function Camera() {
    const webCamRef = useRef<Webcam>(null)
    const { images, selectedIndex, captureImage, replaceImage, setSelectedIndex } = useSelcaStore()
    const { template } = useTemplateStore()

    const capture = () => {
        const imageSrc = webCamRef.current?.getScreenshot()
        if (!imageSrc) return

        if (selectedIndex !== null) {
            replaceImage(selectedIndex, imageSrc)
        } else {
            captureImage(imageSrc)
        }
        setSelectedIndex(null)
    }

    const handleReplace = (index: number) => {
        setSelectedIndex(index)
    }

    return (
        <Box sx={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
            {/* Camera */}
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <Box sx={{ borderRadius: 4, p: 2, backgroundColor: '#557C55', position: 'relative', boxShadow: 2 }}>
                    <Webcam
                        ref={webCamRef}
                        screenshotFormat="image/png"
                        style={{ width: "100%", borderRadius: 8, transform: "scaleX(-1)" }}
                        videoConstraints={{
                            facingMode: "user",
                        }}
                    />

                    <IconButton
                        onClick={capture}
                        sx={{
                            position: 'absolute', left: '50%', bottom: 0, transform: 'translate(-50%, 50%)', backgroundColor: '#F5CBCB', p: 2, border: '5px solid white', boxShadow: 3,
                            '&:hover': {
                                backgroundColor: '#F7CFD8'
                            }
                        }}
                    >
                        <CameraAlt sx={{ fontSize: '36px' }} />
                    </IconButton>
                </Box>

                <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
                    <Image src='/directions/step1.png' width={100} height={100} alt='direction1' />
                    <Typography sx={{ mt: 5, fontFamily: 'Bubblegum Sans, cursive', fontSize: '24px', color: '#27445D' }}> 1. Shot a selca </Typography>
                </Box>

            </Box>

            <Box sx={{}}>
                <Image src='/directions/step2.png' width={100} height={100} alt='direction1' />
                <Typography sx={{ mt: 1, fontFamily: 'Bubblegum Sans, cursive', fontSize: '24px', color: '#27445D', maxWidth: '120px' }}> 2. Check your capture here </Typography>
            </Box>

            {/* SelcaGrid */}
            <Box sx={{ position: 'relative' }}>
                <SelcaGrid
                    images={images}
                    selectedIndex={selectedIndex}
                    onReplace={handleReplace}
                />
                <Box sx={{ position: 'absolute', top: 0, transform: 'translate(-3%, -5%)', pointerEvents: 'none', }}>
                    <Image src={template} height={695} width={240} alt='template' />
                </Box>
            </Box>

            <Box sx={{}}>
                <Image src='/directions/step3.png' width={100} height={100} alt='direction1' />
                <Typography sx={{ mt: 1, fontFamily: 'Bubblegum Sans, cursive', fontSize: '24px', color: '#27445D', maxWidth: '120px' }}> 3. Need a retry? Click it </Typography>
            </Box>




        </Box>

    )
}

export default Camera
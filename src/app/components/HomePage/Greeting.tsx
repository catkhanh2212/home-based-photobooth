'use client'

import { Box, Typography } from '@mui/material'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import React from 'react'

function Greeting() {
    const router = useRouter()

    const handleStart = () => {
        router.push(`/selca`)
    }

    return (
        <Box sx={{ px: 12 }}>
            <motion.div
                initial={{ x: -100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.6 }}
            >
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                    <Image src='/selcat/sayhi.png' alt='selcat' width={400} height={600} />
                    <Box sx={{ p: 4, borderRadius: 8, backgroundColor: '#E1E9C9', }}>
                        <Typography sx={{ fontFamily: 'Caveat Brush, cursive', color: '#4B352A', fontSize: '36px' }}>
                            Meowlo~, me Selcat
                        </Typography>

                        <Typography sx={{ fontFamily: 'Caveat Brush, cursive', color: '#4B352A', fontSize: '20px' }}>
                            Me here to bring you the best home-based photobooth!!! :3
                        </Typography>
                    </Box>
                </Box>

                <Box onClick={() => handleStart()} sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <Box
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            backgroundColor: '#FFC6C6',
                            width: 'fit-content',
                            px: 2,
                            borderRadius: 2,
                            cursor: 'pointer',
                            '&:hover': {
                                backgroundColor: '#FFCBCB',
                            }
                        }}
                    >
                        <Typography
                            sx={{
                                fontFamily: 'Acme, sans-serif',
                                color: '#4B352A',
                                fontSize: '36px',
                                fontWeight: 'bold',
                                '&:hover': {
                                    color: '#5b4133'
                                }
                            }}
                        >
                            Start »
                        </Typography>
                    </Box>
                </Box>
            </motion.div>


            <motion.div
                initial={{ x: 100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
            >
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                    <Box sx={{ p: 4, borderRadius: 8, backgroundColor: '#E1E9C9', }}>
                        <Typography sx={{ fontFamily: 'Caveat Brush, cursive', color: '#4B352A', fontSize: '36px' }}>
                            You dun know what to start with?
                        </Typography>

                        <Typography sx={{ fontFamily: 'Caveat Brush, cursive', color: '#4B352A', fontSize: '20px' }}>
                            Dun worry, it&apos; varee eazy! Professor Selcat is always here to help :D
                        </Typography>
                    </Box>
                    <Image src='/selcat/professor.png' alt='selcat' width={400} height={600} />
                </Box>
            </motion.div>

        </Box>

    )
}

export default Greeting
import { Box, Typography } from '@mui/material'
import Image from 'next/image'
import React from 'react'

function Purpose() {
    return (
        <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', p: 4, gap: 4 }}>
                <Box
                    sx={{
                        borderRadius: 4,
                        overflow: 'hidden',
                        maxWidth: 250
                    }}
                >
                    <Image
                        src='/selcat/photobooth.png'
                        alt='working'
                        width={0}
                        height={0}
                        sizes="100vw"
                        style={{
                            width: '100%',
                            height: 'auto',
                            display: 'block'
                        }}
                    />
                </Box>




                <Box
                    sx={{
                        p: 4,
                        borderRadius: 8,
                        backgroundColor: '#E1E9C9',
                    }}
                >
                    <Typography
                        sx={{
                            fontFamily: 'Caveat Brush, cursive',
                            color: '#4B352A',
                            fontSize: '36px',
                            mb: 2,
                        }}
                    >
                        Selcat really want to give you the best experience
                    </Typography>

                    <Typography
                        sx={{
                            fontFamily: 'Caveat Brush, cursive',
                            color: '#4B352A',
                            fontSize: '22px',
                            mb: 2,
                        }}
                    >
                        Just like many of you, Selcat can’t resist the charm of photobooth shops
                        — the long queues, the racks of cute outfits, the accessories… such a FOMO moment!
                        Back in my student days, though, me had to think twice before spending on a session,
                        and often didn’t have anyone to take pictures with. Selcat only tried it once in person,
                        but that one time left a fresh, unforgettable memory.
                    </Typography>

                    <Typography
                        sx={{
                            fontFamily: 'Caveat Brush, cursive',
                            color: '#4B352A',
                            fontSize: '22px',
                            mb: 0, // bỏ khoảng trắng cuối
                        }}
                    >
                        Holding on to those special memories, Selcat knew that not everyone has
                        the chance to visit a photobooth in person — so me brought that joy to you online.
                    </Typography>
                </Box>
            </Box>
        </Box>
    )
}

export default Purpose
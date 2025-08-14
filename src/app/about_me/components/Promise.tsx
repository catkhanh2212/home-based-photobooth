import { Box, Typography } from '@mui/material'
import Image from 'next/image'
import React from 'react'

function Promise() {
    return (
        <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', p: 4, gap: 8 }}>
                <Box>
                    <Box sx={{ p: 4, borderRadius: 8, backgroundColor: '#E1E9C9', }}>
                        <Typography sx={{ fontFamily: 'Caveat Brush, cursive', color: '#4B352A', fontSize: '36px' }}>
                            Selcatsu is still learning everyday
                        </Typography>

                        <Typography sx={{ whiteSpace: 'pre-line', fontFamily: 'Caveat Brush, cursive', color: '#4B352A', fontSize: '22px', my: 2 }}>
                            <Box sx={{ '& > *:not(:last-child)': { mb: 2 } }}>
                                <Box component="span" display="block">
                                    Selcat know me still have a lot of shortcomings, and Selcat is constantly trying to learn and improve — from making this website better to designing frames that feel more complete and polished. So if me ever mess up and leave you unsatisfied, please don’t get mad and abandon me /ᐠ｡‸｡ᐟ\ Instead, let me know! Selcat promise I’ll listen, learn, and get better.
                                </Box>
                                <Box component="span" display="block">
                                    Selcat may be a slow, silly little cat, but me really trying my best to grow. So please… keep believing in me!! 🐾
                                </Box>
                            </Box>

                        </Typography>
                    </Box>

                    <Typography sx={{ fontFamily: 'Caveat Brush, cursive', color: '#4B352A', fontSize: '32px', mt: 2, textAlign: 'center' }}>
                        And most of all, thank you for choosing Selcatsu — you’re the reason this little cat keeps going!!  /ᐠ ˵`{'>'}` ⩊ `{'<'}`˵マ
                    </Typography>
                </Box>


                <Image src='/selcat/promise.png' alt='working' width={300} height={450} />

            </Box>
        </Box>
    )
}

export default Promise
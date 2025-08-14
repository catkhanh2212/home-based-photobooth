import { Box, Typography } from '@mui/material'
import Image from 'next/image'
import React from 'react'

function Story() {
    return (
        <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', p: 4, gap: 8 }}>
                <Box sx={{ p: 4, borderRadius: 8, backgroundColor: '#E1E9C9', }}>
                    <Typography sx={{ fontFamily: 'Caveat Brush, cursive', color: '#4B352A', fontSize: '36px' }}>
                        Meowlo~, me Selcat
                    </Typography>

                    <Typography sx={{ whiteSpace: 'pre-line', fontFamily: 'Caveat Brush, cursive', color: '#4B352A', fontSize: '22px', my: 2 }}>
                        <Box sx={{ '& > *:not(:last-child)': { mb: 2 } }}>
                            <Box component="span" display="block">Welcome ya all coming to my homeland. Thanks for stopping by to hang out with me. Lemme give you a quick intro about yours truly 😼</Box>
                            <Box component="span" display="block">
                                Selcat is a silly little cat, who is currently unemployed :( During those headache days of hopeless job hunting, me came up with the idea of making a little home-based photobooth so you can snap selcas easily and have fun like you’re in a fancy Korean photo studio—right in your living room. And just like that… <strong>Selcatsu</strong> was born!!
                            </Box>
                        </Box>

                    </Typography>
                </Box>

                <Image src='/selcat/working.png' alt='working' width={280} height={300} />
            </Box>
        </Box>
    )
}

export default Story
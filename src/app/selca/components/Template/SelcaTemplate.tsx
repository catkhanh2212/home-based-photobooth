import { Box, Grid } from '@mui/material'
import Image from 'next/image'
import React from 'react'

type Props = {
    images: string[]
}


function SelcaTemplate({ images }: Props) {
    return (
        <Grid
            container
            direction={'column'}
            sx={{ backgroundColor: '#FFD0D0', px: 1, borderRadius: 2, gap: '5.5px' }}
        >
            {images.map((image, index) => (
                <Grid key={index}>
                    <Box
                        sx={{
                            borderRadius: 2,
                            transform: "scaleX(-1)",
                            '&:hover': {
                                cursor: 'pointer'
                            },
                            transition: '0.3s',
                        }}
                    >
                        <Image src={image} alt='selca' width={210} height={150} />
                    </Box>
                </Grid>
            ))}
        </Grid>
    )
}

export default SelcaTemplate
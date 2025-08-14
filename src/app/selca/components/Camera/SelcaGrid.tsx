import { CameraEnhance } from '@mui/icons-material'
import { Box, Grid } from '@mui/material'
import Image from 'next/image'
import React from 'react'

type Props = {
    images: string[]
    selectedIndex: number | null
    onReplace: (index: number) => void
}

function SelcaGrid({ images, selectedIndex, onReplace }: Props) {

    const filledImages = [...images, ...Array(4 - images.length).fill(null)].slice(0, 4)

    return (
        <Grid
            container
            direction="column"
            sx={{
                backgroundColor: '#FFD0D0',
                px: 1,
                borderRadius: 2,
                gap: '5.5px',
            }}
        >
            {filledImages.map((image, index) => (
                <Grid key={index}>
                    <Box
                        onClick={() => onReplace(index)}
                        sx={{
                            borderRadius: 2,
                            transform: 'scaleX(-1)',
                            '&:hover': {
                                cursor: 'pointer',
                            },
                            transition: '0.3s',
                        }}
                    >
                        <Image
                            src={image || '/alt_selca.png'}
                            alt={`capture-${index}`}
                            width={210}
                            height={150}
                        />
                        {selectedIndex === index && (
                            <Box
                                sx={{
                                    position: 'absolute',
                                    bottom: '50%',
                                    left: '50%',
                                    transform: 'translate(-50%, 50%)',
                                    borderRadius: '50%',
                                    padding: '6px',
                                    display: 'flex',
                                    backgroundColor: '#F5F7F8',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    zIndex: 2,
                                }}
                            >
                                <CameraEnhance sx={{ color: '#343131', fontSize: 28 }} />
                            </Box>
                        )}
                    </Box>
                </Grid>
            ))}

        </Grid>
    )
}

export default SelcaGrid
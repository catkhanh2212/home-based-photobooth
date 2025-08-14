import { Box, Typography } from '@mui/material'
import React, { useRef } from 'react'
import FilteredSelca from '../Filter/FilteredSelca'
import Image from 'next/image'
import { toPng } from 'html-to-image'
import { useTemplateStore } from '@/app/store/templateStore'
import { AutoAwesome } from '@mui/icons-material'

function Export() {
    const selcaRef = useRef<HTMLDivElement>(null)
    const { template } = useTemplateStore()

    const handleDownload = async () => {
        if (selcaRef.current) {
            try {
                const dataUrl = await toPng(selcaRef.current, {
                    cacheBust: true,
                });

                const link = document.createElement('a')
                link.download = 'selcatsu.png'
                link.href = dataUrl
                link.click()
            } catch (err) {
                console.error('Error exporting image', err)
            }
        }
    }

    return (
        <Box sx={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24 }}>
            <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                <Image src='/selcat/export.png' alt='export' width={400} height={450} />

                <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                    <Box
                        onClick={handleDownload}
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
                            Download
                        </Typography>
                        
                        <AutoAwesome sx={{
                            color: '#4B352A',
                            fontSize: '36px',
                            fontWeight: 'bold',
                            '&:hover': {
                                color: '#5b4133'
                            }, 
                            ml: 1
                        }} />
                    </Box>
                </Box>
            </Box>

            <Box
                sx={{
                    position: 'relative',
                    display: 'grid',
                    gridTemplateAreas: `"overlap"`,
                    alignItems: 'center',
                    justifyContent: 'center'
                }}
                ref={selcaRef}
            >
                {/* Ảnh selca (dưới) */}
                <Box sx={{ gridArea: 'overlap', zIndex: 0 }}>
                    <FilteredSelca />
                </Box>

                {/* Template (trên) */}
                <Box sx={{ gridArea: 'overlap', zIndex: 1, pointerEvents: 'none' }}>
                    <Image src={template} height={695} width={235} alt="template" />
                </Box>
            </Box>

        </Box>
    )
}

export default Export
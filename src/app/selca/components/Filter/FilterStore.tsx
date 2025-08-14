/* eslint-disable @next/next/no-img-element */
'use client'

import { useFilterStore } from '@/app/store/filterStore'
import { Box, Skeleton, Typography } from '@mui/material'
import axios from 'axios'
import Image from 'next/image'
import React, { useCallback, useEffect, useState } from 'react'

const filters = [
    { name: 'original', label: 'Original' },
    { name: 'clarendon', label: 'Clarendon' },
    { name: 'valencia', label: 'Valencia' },
    { name: 'softLight', label: 'Soft Light' },
    { name: 'sunsetGlow', label: 'Sunset Glow' },
    { name: 'cinematicFade', label: 'Cinematic Fade' },
    { name: 'pastelGlow', label: 'Pastel Glow' },
    { name: 'tealOrange', label: 'Teal Orange' },
    { name: 'highContrast', label: 'High Contrast' },
]

function FilterStore() {
    const [previews, setPreviews] = useState<{ filterName: string, filterLabel: string, image: string }[]>([])
    const [selected, setSelected] = useState('original')
    const [loading, setLoading] = useState(true)

    const { setFilter } = useFilterStore()

    const sampleImageUrl = '/model.png'

    const handleSelectFilter = useCallback((filterName: string) => {
        setFilter(filterName)
        setSelected(filterName)
    }, [setFilter])    

    const skeletons = Array.from({ length: filters.length })

    const toBase64FromUrl = useCallback(async (url: string): Promise<string> => {
        const res = await fetch(url);
        const blob = await res.blob();
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result as string);
            reader.onerror = reject;
            reader.readAsDataURL(blob);
        });
    }, [])
    

    useEffect(() => {
        const loadPreviews = async () => {
            const results: { filterName: string; filterLabel: string; image: string }[] = [];

            for (const f of filters) {
                const base64Image = await toBase64FromUrl(sampleImageUrl);

                const res = await axios.post('/api/filter', {
                    imageBase64: base64Image,
                    filter: f.name,
                });

                results.push({ filterName: f.name, filterLabel: f.label, image: res.data.image })
            }

            setPreviews(results)
            setLoading(false)
        };

        loadPreviews()
    }, [])

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%', alignItems: 'center' }}>
            <Image src='/store.png' alt='store' width={750} height={200} />

            <Box sx={{ backgroundColor: '#FFE893', height: '80%', p: 4, width: '800px', borderRadius: 8, boxShadow: 4 }}>
                <Box
                    sx={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        overflowY: 'auto',
                        maxHeight: '420px',
                        p: 2,
                        boxSizing: 'border-box',
                        scrollbarGutter: 'stable both-edges',
                        '&::-webkit-scrollbar-track': {
                            background: 'transparent',
                            marginTop: '8px',
                            marginBottom: '8px',
                        },
                        '&::-webkit-scrollbar': {
                            width: '8px',
                        },
                        '&::-webkit-scrollbar-thumb': {
                            backgroundColor: 'rgba(0,0,0,0.3)',
                            borderRadius: '4px',
                        },
                        '&::-webkit-scrollbar-thumb:hover': {
                            backgroundColor: 'rgba(0,0,0,0.5)',
                        }
                    }}
                >
                    {loading
                        ? skeletons.map((_, index) => (
                            <Box key={index} sx={{ mb: 1 }}>
                                {/* Box skeleton */}
                                <Skeleton
                                    variant="rectangular"
                                    width={200}
                                    height={150}
                                    sx={{ borderRadius: 2, mb: 1 }}
                                />
                                {/* Text skeleton */}
                                <Skeleton variant="text" width={80} sx={{ mx: 'auto' }} />
                            </Box>
                        )) :
                        previews.map((preview, index) => (
                            <Box key={index} sx={{ mb: 1 }}>
                                <Box
                                    onClick={() => handleSelectFilter(preview.filterName)}
                                    sx={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        backgroundColor: 'white',
                                        width: '200px',
                                        height: '150px',
                                        border: selected === preview.filterName ? '6px solid #A8CD89' : null,
                                        borderRadius: 2,
                                        cursor: 'pointer',
                                        overflow: 'hidden',
                                        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                                        '&:hover': {
                                            transform: 'scale(1.05)',
                                            boxShadow: 2
                                        }
                                    }}
                                >
                                    <img
                                        src={preview.image}
                                        alt={`frame-${index}`}
                                        width={200}
                                        height={150}
                                        style={{ objectFit: 'cover', display: 'block' }}
                                    />
                                </Box>

                                <Box sx={{ display: 'table', mx: 'auto', backgroundColor: '#F9C0AB', minWidth: '80px', my: 2, px: 2 }}>
                                    <Typography sx={{ fontFamily: 'Bubblegum Sans, cursive', fontSize: '16px', color: '#557C55', textAlign: 'center' }}>
                                        {preview.filterLabel}
                                    </Typography>
                                </Box>
                            </Box>

                        ))}
                </Box>
            </Box>

        </Box>
    )
}

export default FilterStore

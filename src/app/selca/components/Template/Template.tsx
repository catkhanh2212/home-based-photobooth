'use client'

import { Box } from '@mui/material'
import React from 'react'
import SelcaTemplate from './SelcaTemplate'
import TemplateStore from './TemplateStore'
import { useTemplateStore } from '@/app/store/templateStore'
import Image from 'next/image'

function Template() {
    const images = Array(4).fill("/alt_selca.png")

    const { template } = useTemplateStore()

    return (
        <Box sx={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24 }}>
            <Box sx={{ position: 'relative' }}>
                <SelcaTemplate images={images} />

                <Box sx={{ position: 'absolute', top: 0, transform: 'translate(-5%, -5%)' }}>
                    <Image src={template} height={695} width={240} alt='template' />
                </Box>
            </Box>

            <TemplateStore />

        </Box>
    )
}

export default Template
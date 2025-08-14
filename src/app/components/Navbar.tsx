'use client'

import { AutoAwesome } from '@mui/icons-material'
import { Box, Typography } from '@mui/material'
import Image from 'next/image'
import React, { useEffect } from 'react'
import { useNavStore } from '../store/navStore'
import { usePathname, useRouter } from 'next/navigation'

function Navbar() {
    const { nav, setNav } = useNavStore()
    const router = useRouter()

    const pathname = usePathname()

    useEffect(() => {
        const current = pathname.replace('/', '')
        setNav(current)
    }, [pathname, setNav])

    const handleNav = ( nav: string ) => {
        router.push(`/${nav}`)
    }

    return (
        <Box sx={{ display: 'flex', width: '100%', alignItems: 'center', p: 1, px: 2, gap: 4 }}>
            <Box onClick={() => handleNav("")} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                <Image src='/logo.png' width={50} height={50} alt='logo' />
                <Typography sx={{ fontFamily: 'Bubblegum Sans, cursive', fontSize: '24px', fontWeight: 'bold', color: '#557C55' }}>
                    Selcatsu
                </Typography>
            </Box>

            <Box onClick={() => handleNav("selca")} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                <Typography sx={{ fontFamily: 'Bubblegum Sans, cursive', fontSize: '24px', color: nav === 'selca' ? '#3F3B6C' : '#557C55' }}> Shot a selca </Typography>
                <AutoAwesome sx={{ ml: 1, color: nav === 'selca' ? '#9F8383' : '#black' }}/>
            </Box>

            <Box onClick={() => handleNav("about_me")} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                <Typography sx={{ fontFamily: 'Bubblegum Sans, cursive', fontSize: '24px', color: nav === 'about_me' ? '#3F3B6C' : '#557C55' }}> About me </Typography>
            </Box>          
        </Box>
    )
}

export default Navbar
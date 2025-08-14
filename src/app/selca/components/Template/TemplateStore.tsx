'use client'

import { useTemplateStore } from '@/app/store/templateStore'
import { Box, Skeleton } from '@mui/material'
import Image from 'next/image'
import React, { useEffect, useState } from 'react'

function TemplateStore() {
  const [frames, setFrames] = useState<string[]>([])
  const { setTemplate } = useTemplateStore()
  const [selected, setSelected] = useState('/frame/birthday.png')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/frames')
      .then(res => res.json())
      .then(data => {
        setFrames(data)
        setLoading(false)
      })
  }, [])

  const handleSelectTemplate = (temp: string) => {
    setTemplate(temp)
    setSelected(temp)
  }

  const skeletons = Array.from({ length: frames.length })


  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%', alignItems: 'center' }}>
      <Image src='/store.png' alt='store' width={750} height={200} />

      <Box sx={{ backgroundColor: '#FFE893', height: '80%', p: 4, width: '750px', borderRadius: 8, boxShadow: 4 }}>
        <Box
          sx={{
            display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', overflowY: 'auto', maxHeight: '420px', p: 1.5,
            boxSizing: 'border-box',
            scrollbarGutter: 'stable both-edges',
            '&::-webkit-scrollbar-track': {
              background: 'transparent',
              marginTop: '8px',
              marginBottom: '8px', // padding dọc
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
                  width={120}
                  height={315}
                  sx={{ borderRadius: 2, mb: 1 }}
                />
                {/* Text skeleton */}
                <Skeleton variant="text" width={80} sx={{ mx: 'auto' }} />
              </Box>
            )) :
            frames.map((src, index) => (
              <Box
                key={index}
                onClick={() => handleSelectTemplate(src)}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: 'white',
                  p: 1,
                  mb: 1,
                  border: selected === src ? '6px solid #A8CD89' : '2px solid transparent',
                  borderRadius: 2,
                  overflow: 'hidden',
                  cursor: 'pointer',
                  '&:hover': {
                    boxShadow: 2
                  }
                }}
              >
                <Image
                  src={src}
                  alt={`frame-${index}`}
                  width={50}
                  height={50}
                  style={{ width: '100px', height: 'auto' }}
                />
              </Box>
            ))}
        </Box>
      </Box>

    </Box>
  )
}

export default TemplateStore
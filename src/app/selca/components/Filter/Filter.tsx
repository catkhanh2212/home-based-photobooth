'use client'

import { Box } from '@mui/material'
import React from 'react'
import FilterStore from './FilterStore'
import FilteredSelca from './FilteredSelca'
import { useTemplateStore } from '@/app/store/templateStore'
import Image from 'next/image'

function FilterSelca() {
  const { template } = useTemplateStore()
  return (
    <Box sx={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24 }}>
      <Box sx={{ position: 'relative' }}>
        <FilteredSelca />
        <Box sx={{ position: 'absolute', top: 0, transform: 'translate(-5%, -5%)' }}>
          <Image src={template} height={695} width={240} alt='template' />
        </Box>
      </Box>
      
      <FilterStore />
    </Box>
  )
}

export default FilterSelca
'use client'

import { useFilterStore } from '@/app/store/filterStore'
import { useSelcaStore } from '@/app/store/selcaStore'
import { Box } from '@mui/material'
import React, { useEffect, useState } from 'react'
import SelcaTemplate from '../Template/SelcaTemplate'
import axios from 'axios'

function FilteredSelca() {
    const { images } = useSelcaStore()
    const { filter } = useFilterStore()
    const [filteredImages, setFilteredImages] = useState(images || [])

    // Chuyển URL -> base64
    const toBase64FromUrl = async (url: string) => {
        const res = await fetch(url);
        const blob = await res.blob();
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result);
            reader.onerror = reject;
            reader.readAsDataURL(blob);
        });
    };

    useEffect(() => {
        const applyFilterToAll = async () => {
            if (!images?.length) return;

            const newFilteredImages = [];

            for (const img of images) {
                const base64Image = await toBase64FromUrl(img);

                const res = await axios.post('/api/filter', {
                    imageBase64: base64Image,
                    filter: filter,
                });

                newFilteredImages.push(res.data.image);
            }

            setFilteredImages(newFilteredImages);
        };

        applyFilterToAll();
    }, [filter, images]);

    return (
        <Box sx={{ }}>
            <SelcaTemplate images={filteredImages} />
        </Box>
    )
}

export default FilteredSelca
"use client"

import cat from '@/app/lottie/cat.json';
import Lottie from "lottie-react";

export default function CatLottie() {
    return (
        <Lottie
            animationData={cat}
            loop={true}
            autoplay={true}
            style={{ width: '500px', height: '280px' }}
        />
    );
}

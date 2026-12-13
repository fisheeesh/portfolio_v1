"use client"

import dynamic from 'next/dynamic';
import Link from "next/link";

const CatLottie = dynamic(() => import('@/components/shared/cat-lottie'), {
    ssr: false,
    loading: () => <div style={{ width: '500px', height: '280px' }} />,
});

function NotFound() {
    return (
        <div className='min-h-screen flex items-center text-sm px-8 md:text-base justify-center text-center flex-col bg-white'>
            <CatLottie />
            <p className='font-medium text-7xl'>404</p>
            <p className='max-w-sm mx-auto mb-5'>The page you are looking for doesn&apos;t exist. Please return to the homepage.</p>
            <Link href='/' className='transition duration-300 rounded-full font-medium hover:text-brand'>
                &larr; Go Back
            </Link>
        </div>
    );
}

export default NotFound;




import Image from 'next/image'
import React from 'react'
import Link from 'next/link'

import {
    IconBrandDiscord,
    IconBrandGithub,
    IconBrandLinkedin,
    IconBrandX,
} from '@tabler/icons-react'

const handles = [
    {
        label: 'GitHub',
        href: 'https://github.com/Bhuppibisht',
        icon: <IconBrandGithub className="h-7 w-7" />,
        className:
            'group/btn shadow-input relative flex h-10 items-center justify-start rounded-full px-6 py-3 font-medium transition-all duration-200 text-neutral-700 dark:text-neutral-200 hover:bg-neutral-900 hover:text-white dark:hover:bg-white dark:hover:text-black',
    },
    {
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/bhupendrasingh05/',
        icon: <IconBrandLinkedin className="h-7 w-7" />,
        className:
            'group/btn shadow-input relative flex h-10 items-center justify-start rounded-full px-6 py-3 font-medium transition-all duration-200 text-blue-600 dark:text-blue-400 hover:bg-blue-500 hover:text-white dark:hover:bg-blue-500 dark:hover:text-white',
    },
    {
        label: 'X',
        href: 'https://x.com/Bhuppibisht05/',
        icon: <IconBrandX className="h-7 w-7" />,
        className:
            'group/btn shadow-input relative flex h-10 items-center justify-start rounded-full px-6 py-3 font-medium transition-all duration-200 text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black',
    },
    {
        label: 'Discord',
        href: 'https://discord.gg/Cjna68Pk',
        icon: <IconBrandDiscord className="h-7 w-7" />,
        className:
            'group/btn shadow-input relative flex h-10 items-center justify-start rounded-full px-6 py-3 font-medium transition-all duration-200 text-purple-500 dark:text-purple-400 hover:bg-purple-500/70 hover:text-white dark:hover:bg-purple-500/70 dark:hover:text-white',
    },
]

const Hero = () => {
    return (
        <section className="w-full xl:h-[80vh] mt-20 xl:mt-52 px-6 sm:px-10 md:px-20 lg:px-32 xl:px-52 text-white">
            <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-10">

                {/* Left: Text Content */}
                <div className="text-center md:text-left flex flex-col gap-4 mb-4 md:mb-0">
                    <span className="flex items-center justify-center md:justify-start gap-2 text-neutral-500 dark:text-neutral-400 font-semibold text-3xl md:text-4xl">
                        👋🏻 Hi, I&apos;m
                        <span className="dark:text-orange-500 text-orange-400 font-extrabold">
                            Bhupendra Singh
                        </span>
                    </span>

                    <span className="text-neutral-500 dark:text-neutral-400 font-semibold text-2xl md:text-3xl">
                        A software engineer from India who turns{' '}
                        <span className="dark:text-orange-500 text-orange-400 font-extrabold">
                            customer problems
                        </span>{' '}
                        into working prototypes.
                    </span>

                    <p className="text-neutral-500 dark:text-neutral-400 font-normal text-base md:text-lg max-w-xl mx-auto md:mx-0">
                        I work close to the people using the product: listening for the
                        problem behind the problem, building fast, and iterating with
                        feedback until the solution actually gets used.
                    </p>

                    <div className="flex gap-2 mb-20 md:mb-0 p-2 mt-6 justify-center md:justify-start">
                        {handles.map((handle, idx) => (
                            <Link
                                key={`handle-link-${idx}`}
                                href={handle.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={handle.label}
                                className={handle.className}
                            >
                                {handle.icon}
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Right: Circular profile photo */}
                <div className="flex justify-center md:justify-end">
                    <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden border-4 border-orange-400 dark:border-orange-500 shadow-lg">
                        <Image
                            src="/profile.jpeg"
                            alt="Bhupendra Singh"
                            fill
                            priority
                            sizes="(min-width: 640px) 320px, 256px"
                            className="object-cover object-top"
                        />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Hero
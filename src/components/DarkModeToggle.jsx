import React, { useEffect, useState } from 'react'

const DarkModeToggle = () => {
    const [isDark, setIsDark] = useState(false);
    useEffect(() => {
        if (isDark) {
            document.documentElement.classList.add('dark');
        }
        else {
            document.documentElement.classList.remove('dark');
        }
    }, [isDark]);

    return (
        <>
            <button onClick={() => setIsDark(!isDark)} aria-label='toggle dark mode'
                className="flex items-center justify-center p-2 text-slate-custom hover:text-primary transition-all duration-300">
                <span className="material-symbols-outlined transition-transform group-hover:rotate-[15deg]">dark_mode</span>
            </button>
        </>
    )
}

export default DarkModeToggle
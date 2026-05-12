"use client";
import { useEffect, useState } from "react";
import { Button } from '@heroui/react';
import { Moon02Icon } from '@hugeicons/core-free-icons/index';
import { Sun01Icon } from '@hugeicons/core-free-icons/index';
import { HugeiconsIcon } from '@hugeicons/react';
import { useTheme } from 'next-themes';

const ThemeSwitch = () => {
    const {theme, setTheme} = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setMounted(true);
        }, 0);

        return () => clearTimeout(timer);
    }, []);

    const handleThemeSwitch = () => {
        setTheme(theme === "light" ? "dark" : "light")
    }

    if (!mounted) {
        return <Button variant="primary" aria-label="Toggle theme" />;
    }

    return (
        <Button variant="primary" onClick={handleThemeSwitch} aria-label="Toggle theme">
            {theme === "light" ? <HugeiconsIcon icon={Sun01Icon} /> : <HugeiconsIcon icon={Moon02Icon} />}
        </Button>
    );
};

export default ThemeSwitch;
"use client";
import { Button } from '@heroui/react';
import { Moon02Icon } from '@hugeicons/core-free-icons/index';
import { Sun01Icon } from '@hugeicons/core-free-icons/index';
import { HugeiconsIcon } from '@hugeicons/react';
import { useTheme } from 'next-themes';

const ThemeSwitch = () => {
    const {theme, setTheme} = useTheme();
    const handleThemeSwitch = () => {
        setTheme(theme === "light" ? "dark" : "light")
    }
    return (
        <Button variant="primary" onClick={handleThemeSwitch}>
            {theme === "light" ? <HugeiconsIcon icon={Sun01Icon} /> : <HugeiconsIcon icon={Moon02Icon} />}
        </Button>
    );
};

export default ThemeSwitch;
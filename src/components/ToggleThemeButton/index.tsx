'use client';
import { useTheme } from 'next-themes';
import { useMounted } from '@/lib/useMounted';

export const ToggleThemeButton = () => {
    const mounted = useMounted();
    const { theme, setTheme } = useTheme();

    if (!mounted) {
        return null;
    }

    return (
        <button
            className={`w-fit p-2 rounded-md hover:scale-110 active:scale-100 duration-200 bg-slate-200 dark:bg-black`}
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        >
            {theme === 'light' ? 'Light' : 'Dark'}
        </button>
    );
};

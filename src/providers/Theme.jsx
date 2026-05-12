import { ThemeProvider } from 'next-themes';

const ThemePro = ({children}) => {
    return (
        <ThemeProvider attribute="class" defaultTheme="light" >
            {children}
        </ThemeProvider>
    );
};

export default ThemePro;
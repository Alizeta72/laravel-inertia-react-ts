import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.jsx',
    ],

    theme: {
    extend: {
        fontFamily: {
            sans: ['Figtree', ...defaultTheme.fontFamily.sans],
        },

        colors: {
            background: "var(--background)",
            foreground: "var(--foreground)",
            border: "var(--border)",
            ring: "var(--ring)",
            primary: "var(--primary)",
            secondary: "var(--secondary)",
            muted: "var(--muted)",
            accent: "var(--accent)",
            destructive: "var(--destructive)",
            card: "var(--card)",
            popover: "var(--popover)",
        },

        borderRadius: {
            lg: "var(--radius)",
            md: "calc(var(--radius) - 2px)",
            sm: "calc(var(--radius) - 4px)",
        }
    },
},

    plugins: [forms],
};

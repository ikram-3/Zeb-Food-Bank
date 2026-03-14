const mix = require('laravel-mix');

/*
 |--------------------------------------------------------------------------
 | Mix Asset Management
 |--------------------------------------------------------------------------
 |
 | Mix provides a clean, fluent API for defining some Webpack build steps
 | for your Laravel applications. By default, we are compiling the CSS
 | file for the application as well as bundling up all the JS files.
 |
 */

mix.js('resources/js/app.js', 'public/js')
    .react()
    .disableNotifications()
    .postCss('resources/css/app.css', 'public/css', [
        require('postcss-import'),
        require('tailwindcss'),
        require('autoprefixer'),
    ])
    .webpackConfig({
        ...require('./webpack.config'),
        stats: {
            children: false,
        },
        ignoreWarnings: [
            {
                message: /autoprefixer: Replace color-adjust to print-color-adjust/i,
            },
        ],
    });

if (mix.inProduction()) {
    mix.version();
}

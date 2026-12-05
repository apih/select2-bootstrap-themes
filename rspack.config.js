const path = require('path');
const rspack = require('@rspack/core');
const { defineConfig } = require('@rspack/cli');
const { name, version, repository, author, license, browserslist } = require('./package.json');

const banner = `/*!
 * ${name} v${version} (${repository.url})
 * (c) 2026 ${author}
 * Released under the ${license} License.
 */`;

// Each theme is built twice into dist: readable (bootstrap4.css) and minified (bootstrap4.min.css)
const themes = ['bootstrap4', 'bootstrap5'];

// Lightning CSS flattens the nested source for these targets
const targets = browserslist;

const build = (minify) => ({
    name: minify ? 'minified' : 'readable',
    mode: 'production',
    entry: Object.fromEntries(themes.map((theme) => [theme, `./src/${theme}.css`])),
    output: {
        path: path.resolve(__dirname, 'dist'),
        filename: '[name].js',
        cssFilename: minify ? '[name].min.css' : '[name].css',
        // The readable build would otherwise empty the folder the minified build writes to
        clean: false,
    },
    stats: {
        preset: 'normal',
        assets: true,
        modules: false,
    },
    performance: {
        hints: false,
    },
    plugins: [
        // Added after minification, so the minifier can't strip it
        new rspack.BannerPlugin({
            banner,
            raw: true,
            test: /\.css$/,
            stage: rspack.Compilation.PROCESS_ASSETS_STAGE_REPORT,
        }),
    ],
    optimization: {
        minimize: minify,
        minimizer: [
            new rspack.LightningCssMinimizerRspackPlugin({
                minimizerOptions: {
                    targets,
                },
            }),
        ],
    },
    module: {
        rules: [
            {
                test: /\.css$/,
                type: 'css',
                parser: {
                    // The themes only use data URIs, nothing to resolve
                    url: false,
                },
                use: [
                    {
                        loader: 'builtin:lightningcss-loader',
                        options: {
                            targets,
                        },
                    },
                ],
            },
        ],
    },
});

module.exports = defineConfig([build(false), build(true)]);

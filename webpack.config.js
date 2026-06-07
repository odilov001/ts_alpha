const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const path = require('path');
const fs = require('fs');

const entries = {};

fs.readdirSync(path.resolve(__dirname, 'src'))
	.filter((file) => file.endsWith('.ts'))
	.forEach((file) => {
		const name = path.basename(file, '.ts');
		entries[name] = `./src/${file}`;
	});

const htmlPlugins = fs
	.readdirSync(path.resolve(__dirname, 'public'))
	.filter((file) => file.endsWith('.html'))
	.map((file) => {
		const name = path.basename(file, '.html');

		return new HtmlWebpackPlugin({
			template: `./public/${file}`,
			filename: `${name}/index.html`, // 🔥 CLEAN ROUTE
			chunks: [name],
		});
	});

module.exports = {
	entry: entries,

	output: {
		filename: '[name].bundle.js',
		path: path.resolve(__dirname, 'dist'),
		clean: true,
		publicPath: '/',
	},

	module: {
		rules: [
			{
				test: /\.ts$/,
				use: 'ts-loader',
				exclude: /node_modules/,
			},
			{
				test: /\.css$/,
				use: [MiniCssExtractPlugin.loader, 'css-loader', 'postcss-loader'],
			},
		],
	},

	plugins: [
		...htmlPlugins,
		new MiniCssExtractPlugin({
			filename: '[name].css',
		}),
	],

	devServer: {
		static: {
			directory: path.join(__dirname, 'dist'),
		},
		port: 3000,
		open: true,
		hot: true,

		// 🔥 IMPORTANT: clean URLs ishlashi uchun
		historyApiFallback: {
			rewrites: [
				{ from: /^\/$/, to: '/index/index.html' },
				{ from: /^\/about/, to: '/about/index.html' },
				{ from: /^\/contact/, to: '/contact/index.html' },
			],
		},
	},

	mode: 'development',
};

const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  mode: 'development',
  entry: './src/main.ts',
  devtool: 'inline-source-map',
  module: {
    rules: [
      {
        test: /\.ts$/,
        use: 'ts-loader',
        exclude: /node_modules/,
      },
    ],
  },
  resolve: {
    extensions: ['.ts', '.js'],
  },
  plugins: [
    new HtmlWebpackPlugin({
      title: 'Crash Game',
      templateContent: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="UTF-8" />
            <title>Crash Game</title>
            <style>
              body {
                margin: 0;
                background: #000;
                overflow: hidden;
                font-family: sans-serif;
              }
            </style>
          </head>
          <body>
            <div id="game"></div>
          </body>
        </html>
      `,
    }),
  ],
  output: {
    filename: 'bundle.js',
    path: path.resolve(__dirname, 'dist'),
    clean: true,
  },
  devServer: {
    static: './dist',
    port: 8080,
    open: {
      app: {
        name: 'chrome'
      }
    },
    hot: true,
  },
};

const path = require('path');
const TerserPlugin = require('terser-webpack-plugin');

module.exports = (env, argv) => {
  const isProduction = argv.mode === 'production';
  
  return {
    entry: './src/cycle-calendar.js',
    output: {
      path: path.resolve(__dirname, 'dist'),
      filename: isProduction ? 'cycle-calendar.min.js' : 'cycle-calendar.js',
      library: 'CycleCalendar',
      libraryTarget: 'umd',
      globalObject: 'this',
      clean: true
    },
    module: {
      rules: [
        {
          test: /\.js$/,
          exclude: /node_modules/,
          use: {
            loader: 'babel-loader',
            options: {
              presets: ['@babel/preset-env']
            }
          }
        },
        {
          test: /\.css$/,
          use: ['style-loader', 'css-loader']
        }
      ]
    },
    optimization: {
      minimize: isProduction,
      minimizer: [
        new TerserPlugin({
          terserOptions: {
            compress: {
              drop_console: isProduction,
              drop_debugger: isProduction
            },
            format: {
              comments: false
            }
          },
          extractComments: false
        })
      ]
    },
    externals: {
      // 不打包 layui，需要外部引入
      layui: {
        commonjs: 'layui',
        commonjs2: 'layui',
        amd: 'layui',
        root: 'layui'
      }
    },
    devtool: isProduction ? false : 'source-map'
  };
};
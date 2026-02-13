const path = require('path');
const TerserPlugin = require('terser-webpack-plugin');

module.exports = (env, argv) => {
  const isProduction = argv.mode === 'production';
  
  return {
    entry: './src/cycle-calendar.js',
    output: {
      path: path.resolve(__dirname, 'dist'),
      filename: isProduction ? 'cycle-calendar.min.js' : 'cycle-calendar.js',
      // 移除 library 配置，让组件自己处理全局挂载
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
    // 移除 externals，将 layui 打包进组件
    devtool: isProduction ? false : 'source-map'
  };
};
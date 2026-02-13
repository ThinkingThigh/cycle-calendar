const path = require('path');
const TerserPlugin = require('terser-webpack-plugin');

module.exports = {
  entry: './src/cycle-calendar-external.js',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'cycle-calendar-external.min.js',
    // 移除 library 配置，让组件自己处理全局挂载
    globalObject: 'this',
    clean: false // 不清理 dist 目录，保留内置版本
  },
  externals: {
    // 将 layui 作为外部依赖
    layui: {
      commonjs: 'layui',
      commonjs2: 'layui',
      amd: 'layui',
      root: 'layui'
    }
  },
  module: {
    rules: [
      {
        test: /\.js$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader'
        }
      }
    ]
  },
  optimization: {
    minimize: true,
    minimizer: [
      new TerserPlugin({
        terserOptions: {
          compress: {
            drop_console: true,
          },
          format: {
            comments: false,
          },
        },
        extractComments: false,
      }),
    ],
  },
  resolve: {
    extensions: ['.js']
  },
  mode: 'production'
};
const path = require('path');

module.exports = {
  mode: 'development',
  entry: './src/employee.jsx',
  output: {
    path: path.resolve(__dirname, 'public'),
    filename: 'employees.bundle.js',
  },
  module: {
    rules: [
      {
        test: /\.jsx?$/,
        exclude: /node_modules/,
        use: 'babel-loader',
      },
    ],
  },
  resolve: {
    extensions: ['.js', '.jsx'],
  },
};

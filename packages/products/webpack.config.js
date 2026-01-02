const HtmlWebpackPlugin = require("html-webpack-plugin");
const ModuleFederationPlugin = require("@module-federation/webpack");
const { VueLoaderPlugin } = require("vue-loader");
const deps = require("./package.json").dependencies;

module.exports = {
  mode: "development",
  devServer: {
    port: 3002,
  },
  plugins: [
    new ModuleFederationPlugin({
      name: "products",
      filename: "remoteEntry.js",
      exposes: {
        "./Products": "./src/Products",
      },
      shared: {
        ...deps,
        vue: { singleton: true, requiredVersion: deps.vue },
      },
    }),
    new VueLoaderPlugin(),
    new HtmlWebpackPlugin({
      template: "./public/index.html",
    }),
  ],
  module: {
    rules: [
      {
        test: /\.vue$/,
        loader: "vue-loader",
      },
      {
        test: /\.js$/,
        loader: "babel-loader",
        exclude: /node_modules/,
      },
      {
        test: /\.css$/,
        use: ["style-loader", "css-loader"],
      },
    ],
  },
  resolve: {
    extensions: [".js", ".vue"],
  },
};

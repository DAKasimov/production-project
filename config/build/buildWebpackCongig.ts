import webpack from "webpack"

import { buildLoaders } from "./buildLoaders"
import { buildResolve } from "./buildResolve"
import { BuildPlugins } from "./buildPlugins"
import { BuildOptions } from "./types/config"
import { buildDevServer } from "./buildDevServer"

export const BuildWebpackConfig = (
  options: BuildOptions
): webpack.Configuration => {
  return {
    mode: options.mode,
    entry: options.paths.entry,
    module: {
      rules: buildLoaders(options),
    },
    resolve: buildResolve(),
    output: {
      filename: "[name].[contenthash].js",
      path: options.paths.dist,
      clean: true,
    },
    plugins: BuildPlugins(options.paths.html),
    devtool: options.isDev ? "inline-source-map" : undefined,
    devServer: options.isDev ? buildDevServer(options) : undefined,
  }
}

import webpack from "webpack"
import { BuildWebpackConfig } from "./config/build/buildWebpackCongig"
import { BuildOptions } from "./config/build/types/config"
import { BuildEnv } from "./config/build/types/config"
import path from "path"

const config = (env: BuildEnv): webpack.Configuration => {
  const mode = env.mode || "development"
  const isDev = mode === "development"
  const port = env.port || 3000

  const options: BuildOptions = {
    mode,
    paths: {
      dist: path.resolve(__dirname, "dist"),
      entry: path.resolve(__dirname, "src", "index.tsx"),
      html: path.resolve(__dirname, "public", "index.html"),
    },
    isDev,
    port,
  }

  return BuildWebpackConfig(options)
}

// const config: webpack.Configuration = BuildWebpackConfig(options)

export default config

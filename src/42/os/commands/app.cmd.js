
import appsManager from "../managers/appsManager.js"

export const cli = {
  argsKey: "app",
}

export default async function launchApp(options = {}) {
  const appName = Array.isArray(options.app)
    ? options.app[0]
    : options.app

  if (!appName) {
    throw new Error("Nom de l'application manquant")
  }

  return appsManager.launch(appName)
}

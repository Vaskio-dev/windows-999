
import os from "../42/os.js"
import ui from "../42/ui.js"
import client from "../42/os/network/client.js"
import trap from "../42/fabric/type/error/trap.js"

let cnt = 0
let idleId

trap((err) => {
  cnt++
  cancelIdleCallback(idleId)

  if (cnt > 10) {
    idleId = requestIdleCallback(() => (cnt = 0))
    return
  }

  import("../42/ui/invocables/alert.js").then(({ alert }) => alert(err))
  return false
})

await client.connect()

os.desktop = await ui({
  tag: "body.box-fit.box-v._debug",

  content: [
    {
      scope: "desktop",
      tag: "main#desktop.desktop",

      content: [
        {
          tag: "ui-folder.box-fit.scroll-auto",
          path: "/tests/fixtures/formats/",
          transferable: {
            accept: { kind: ["42_TR_ICON", "42_TR_APP_TAB"] },
            import({ kind }) {
              if (kind.includes("42_TR_APP_TAB")) {
                console.log("Import d'application à implémenter")
                return "revert"
              }
            },
          },
        },
      ],
    },

    {
      scope: "taskbar",
      tag: "footer#taskbar.d-flex.outset.pa-xs",

      content: [
        {
          tag: "button",
          content: "Start",
          picto: "puzzle",

          async menu() {
            return await os.apps.makeMenu()
          },
        },
      ],
    },
  ],
})

// Applications disponibles dans sys42
// os.apps.launch("TextEdit")
// os.apps.launch("Hydra")

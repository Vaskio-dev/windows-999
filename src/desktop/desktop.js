
import os from "../42/os.js"
import ui from "../42/ui.js"
import client from "../42/os/network/client.js"

import trap from "../42/fabric/type/error/trap.js"

// Gestion des erreurs sys42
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

// Connexion au moteur
await client.connect()

// ======================================
// WINDOWS 999 - RETRO VIOLET
// ======================================

document.getElementById("windows999-theme")?.remove()

const style = document.createElement("style")
style.id = "windows999-theme"

style.textContent = `
html, body {
  width: 100%;
  height: 100%;
  margin: 0;
  overflow: hidden;
  font-family: Tahoma, Arial, sans-serif;
}

body {
  background: #35145d;
  color: white;
}

/* BUREAU */

#desktop {
  position: relative;
  flex: 1;
  min-height: 0;
  overflow: hidden;
  background-color: #402064;
  background-image:
    radial-gradient(#ffffff12 1px, transparent 1px),
    linear-gradient(135deg, #25103e, #58308a 60%, #321451);
  background-size: 16px 16px, 100% 100%;
}

/* LOGO WINDOWS 999 */

.desktop-brand {
  position: absolute;
  right: 28px;
  top: 22px;
  display: flex;
  align-items: baseline;
  gap: 9px;
  padding: 10px 15px;
  border: 1px solid #ffffff35;
  background: #1c0b31a8;
  box-shadow: 3px 3px 0 #160925;
  color: white;
  letter-spacing: 2px;
}

.desktop-brand strong {
  font-size: 30px;
  color: #d7aaff;
}

.desktop-brand-small {
  font-size: 12px;
}

.desktop-brand-sub {
  font-size: 10px;
  color: #d6b8f5;
}

/* ICÔNES */

.desktop-icons {
  position: absolute;
  top: 18px;
  left: 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 15px;
}

.desktop-icon {
  width: 90px;
  min-height: 88px;
  padding: 7px 3px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 7px;
  border: 1px solid transparent;
  background: transparent;
  color: white;
  font-family: Tahoma, Arial, sans-serif;
  font-size: 12px;
  text-align: center;
  white-space: pre-line;
  text-shadow: 1px 1px 2px #160925;
  cursor: pointer;
}

.desktop-icon:hover {
  background: #a979df55;
  border: 1px dotted white;
}

.desktop-icon:active {
  background: #ffffff35;
}

/* PETIT TEXTE DU BUREAU */

.desktop-build {
  position: absolute;
  left: 15px;
  bottom: 12px;
  color: #ffffff90;
  font-size: 10px;
  letter-spacing: 2px;
}

/* BARRE DES TÂCHES */

#taskbar {
  position: relative;
  z-index: 10;
  box-sizing: border-box;
  min-height: 42px;
  height: 42px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 4px;
  background: #c8c0d0;
  border-top: 2px solid #ffffff;
  color: #21152c;
  box-shadow: inset 0 1px #eee;
}

/* BOUTONS RÉTRO */

#taskbar button {
  min-height: 30px;
  padding: 3px 12px;
  border: 2px solid;
  border-color: #ffffff #554b60 #554b60 #ffffff;
  background: #c8c0d0;
  color: #21152c;
  font-family: Tahoma, Arial, sans-serif;
  font-weight: bold;
  cursor: pointer;
}

#taskbar button:active {
  border-color: #554b60 #ffffff #ffffff #554b60;
  padding: 4px 11px 2px 13px;
}

#taskbar .start-button {
  min-width: 82px;
  font-size: 14px;
}

.taskbar-divider {
  height: 27px;
  width: 2px;
  border-left: 1px solid #756b80;
  border-right: 1px solid white;
}

.taskbar-status {
  margin-left: 5px;
  font-size: 11px;
  color: #49365c;
  letter-spacing: 1px;
}

.taskbar-clock {
  margin-left: auto;
  min-width: 65px;
  padding: 6px 9px;
  border: 1px solid #81778d;
  border-color: #81778d #fff #fff #81778d;
  background: #d9d2df;
  color: #241633;
  font-size: 12px;
  text-align: center;
}

@media (max-width: 600px) {
  .desktop-brand {
    right: 10px;
    top: 10px;
    transform: scale(.8);
    transform-origin: top right;
  }
}
`

document.head.append(style)

// ======================================
// CONSTRUCTION DU BUREAU
// ======================================

const clock = new Date().toLocaleTimeString("fr-FR", {
  hour: "2-digit",
  minute: "2-digit",
})

os.desktop = await ui({
  tag: "body.box-fit.box-v",

  content: [
    {
      scope: "desktop",
      tag: "main#desktop.desktop",

      content: [
        {
          tag: "div.desktop-brand",

          content: [
            {
              tag: "span.desktop-brand-small",
              content: "WINDOWS",
            },
            {
              tag: "strong",
              content: "999",
            },
            {
              tag: "span.desktop-brand-sub",
              content: "RETRO SYSTEM",
            },
          ],
        },

        {
          tag: "div.desktop-icons",

          content: [
            {
              tag: "button.desktop-icon",
              content: "🖥️\nMon ordinateur",
              click: () => os.actions.launchFolder("/"),
            },

            {
              tag: "button.desktop-icon",
              content: "📝\nBloc-notes",
              click: () => os.apps.launch("TextEdit"),
            },
          ],
        },

        {
          tag: "div.desktop-build",
          content: "WINDOWS 999 • POWERED BY SYS42",
        },
      ],
    },

    {
      scope: "taskbar",
      tag: "footer#taskbar.taskbar",

      content: [
        {
          tag: "button.start-button",
          content: "✦ Start",

          async menu() {
            const apps = await os.apps.makeMenu()

            return [
              ...apps,
              "---",
              {
                label: "Mon ordinateur",
                click: () => os.actions.launchFolder("/"),
              },
            ]
          },
        },

        {
          tag: "div.taskbar-divider",
        },

        {
          tag: "div.taskbar-status",
          content: "SYS42 • RETRO",
        },

        {
          tag: "div.taskbar-clock",
          content: clock,
        },
      ],
    },
  ],
})

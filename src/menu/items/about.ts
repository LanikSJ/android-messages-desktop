import {
  app,
  BrowserWindow,
  MenuItemConstructorOptions,
  shell,
} from "electron";
import fs from "node:fs";
import path from "path";
import { IS_LINUX, IS_MAC, RESOURCES_PATH } from "../../helpers/constants";

const productName = "Android Messages Desktop";
const copyright = "Copyright (c) 2026 Kyle Rosenberg";
const website = "https://github.com/LanikSJ/android-messages-desktop";

let aboutWindow: BrowserWindow | null = null;

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function getIconDataUri(): string | null {
  try {
    const iconPath = path.resolve(RESOURCES_PATH, "icons", "128x128.png");
    const base64 = fs.readFileSync(iconPath).toString("base64");
    return `data:image/png;base64,${base64}`;
  } catch (err) {
    console.warn("Failed to load About icon:", err);
    return null;
  }
}

function openExternalUrl(url: string): void {
  let parsedUrl: URL;
  try {
    parsedUrl = new URL(url);
  } catch {
    return;
  }

  if (parsedUrl.protocol !== "https:") {
    return;
  }

  shell.openExternal(parsedUrl.toString()).catch((err) => {
    console.error("Failed to open About external URL:", err);
  });
}

function buildAboutHtml(): string {
  const iconDataUri = getIconDataUri();
  const escapedName = escapeHtml(productName);
  const escapedVersion = escapeHtml(app.getVersion());
  const escapedCopyright = escapeHtml(copyright);
  const escapedWebsite = escapeHtml(website);
  const escapedLocale = escapeHtml(app.getLocale());

  const iconHtml = iconDataUri
    ? `<img class="icon" src="${iconDataUri}" alt="${escapedName}" width="80" height="80" />`
    : "";

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta
      http-equiv="Content-Security-Policy"
      content="default-src 'none'; img-src data:; style-src 'unsafe-inline';"
    />
    <title>About ${escapedName}</title>
    <style>
      :root {
        color-scheme: light dark;
        --bg: #f6f6f7;
        --fg: #1d1d1f;
        --muted: #5a5a60;
        --link: #0969da;
      }

      @media (prefers-color-scheme: dark) {
        :root {
          --bg: #262629;
          --fg: #f5f5f7;
          --muted: #a1a1a6;
          --link: #58a6ff;
        }
      }

      * {
        box-sizing: border-box;
      }

      html,
      body {
        margin: 0;
        padding: 0;
        height: 100%;
        background: var(--bg);
        color: var(--fg);
        font-family:
          -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        font-size: 13px;
        line-height: 1.5;
      }

      main {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
        min-height: 100%;
        padding: 24px 28px;
      }

      .icon {
        display: block;
        margin-bottom: 12px;
        user-select: none;
      }

      h1 {
        margin: 0 0 2px;
        font-size: 16px;
        font-weight: 600;
      }

      .version {
        margin: 0 0 14px;
        font-size: 12px;
        color: var(--muted);
      }

      .details {
        margin: 0 0 14px;
        font-size: 12px;
        color: var(--fg);
      }

      .details p {
        margin: 2px 0;
      }

      .website {
        margin: 0 0 16px;
        font-size: 12px;
        word-break: break-all;
      }

      .website a {
        color: var(--link);
        text-decoration: none;
      }

      .website a:hover,
      .website a:focus-visible {
        text-decoration: underline;
      }

      .footer {
        margin: 0;
        font-size: 11px;
        color: var(--muted);
      }

      .footer p {
        margin: 2px 0;
      }
    </style>
  </head>
  <body>
    <main>
      ${iconHtml}
      <h1>${escapedName}</h1>
      <p class="version">Version ${escapedVersion}</p>
      <div class="details">
        <p>Messages for web, as a desktop app.</p>
        <p>Not affiliated with Google in any way.</p>
        <p>Android is a trademark of Google LLC.</p>
        <p>${escapedName} is released under the MIT License.</p>
      </div>
      <p class="website">
        <a href="${escapedWebsite}" target="_blank" rel="noreferrer noopener">${escapedWebsite}</a>
      </p>
      <div class="footer">
        <p>${escapedCopyright}</p>
        <p>Locale: ${escapedLocale}</p>
      </div>
    </main>
  </body>
</html>`;
}

function showAboutWindow(): void {
  if (aboutWindow && !aboutWindow.isDestroyed()) {
    aboutWindow.show();
    aboutWindow.focus();
    return;
  }

  aboutWindow = new BrowserWindow({
    width: 390,
    height: 410,
    useContentSize: true,
    resizable: false,
    minimizable: false,
    maximizable: false,
    fullscreenable: false,
    autoHideMenuBar: true,
    show: false,
    title: `About ${productName}`,
    icon: IS_LINUX
      ? path.resolve(RESOURCES_PATH, "icons", "128x128.png")
      : undefined,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  if (!IS_MAC) {
    aboutWindow.removeMenu();
  }

  aboutWindow.on("closed", () => {
    aboutWindow = null;
  });

  aboutWindow.once("ready-to-show", () => {
    aboutWindow?.show();
  });

  aboutWindow.webContents.setWindowOpenHandler(({ url }) => {
    openExternalUrl(url);
    return { action: "deny" };
  });

  aboutWindow.webContents.on("will-navigate", (event, url) => {
    if (url.startsWith("data:text/html")) {
      return;
    }
    event.preventDefault();
    openExternalUrl(url);
  });

  aboutWindow.webContents.on("before-input-event", (event, input) => {
    if (input.type === "keyDown" && input.key === "Escape") {
      event.preventDefault();
      aboutWindow?.close();
    }
  });

  void aboutWindow.loadURL(
    `data:text/html;charset=utf-8,${encodeURIComponent(buildAboutHtml())}`
  );
}

export const aboutMenuItem: MenuItemConstructorOptions = {
  label: `About ${productName}`,
  click: (): void => {
    showAboutWindow();
  },
};

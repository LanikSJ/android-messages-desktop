import { Menu } from "electron";
import { createBaseMenuTemplate } from "../menu/baseMenu";
import { devMenuTemplate } from "../menu/devMenu";
import { helpMenuTemplate } from "../menu/helpMenu";
import { IS_DEV } from "./constants";

export class MenuManager {
  constructor() {
    const menus = createBaseMenuTemplate();
    if (IS_DEV) {
      menus.push(devMenuTemplate);
    }
    menus.push(helpMenuTemplate);
    Menu.setApplicationMenu(Menu.buildFromTemplate(menus));
  }
}

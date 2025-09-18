"use client";
import { Menu } from "@mantine/core";
import { IconSettingsFilled } from "@tabler/icons-react";
import ColorSchemaSwitch from "../ColorSchema/ColorSchemaSwitch";

export default function ConfigMenu() {
  return (
    <div>
      <Menu withArrow>
        <Menu.Target>
          <IconSettingsFilled className="hover:cursor-pointer" />
        </Menu.Target>
        <Menu.Dropdown>
          <Menu.Item closeMenuOnClick={false}>
            <ColorSchemaSwitch />
          </Menu.Item>
        </Menu.Dropdown>
      </Menu>
    </div>
  );
}

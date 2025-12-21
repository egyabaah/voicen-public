import React from "react";
import PressableIcon from "../buttons/PressableIcon";
import { Margins } from "../ui/styles/styles";

export type AutoScrollToggleProps = {
  onPress: () => void;
  iconColor: string;
  marginRight?: number;
};

export default function AutoScrollToggle({
  onPress,
  iconColor,
  marginRight = Margins.l,
}: AutoScrollToggleProps) {
  return (
    <PressableIcon
      iconName={"map-marker-star-outline"}
      iconSize={24}
      iconColor={iconColor}
      onPress={onPress}
      hitSlop={10}
      pressableStyle={{ marginRight }}
      materialCommunity={true}
    />
  );
}

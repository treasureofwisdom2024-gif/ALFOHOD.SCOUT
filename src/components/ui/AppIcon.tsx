"use client";
import React from "react";
import * as OutlineIcons from "@heroicons/react/24/outline";

type IconName = keyof typeof OutlineIcons;

export default function AppIcon({
  name,
  size = 24,
  className = "",
}: {
  name: string;
  size?: number;
  className?: string;
}) {
  // @ts-ignore
  const IconComponent = OutlineIcons[name as IconName];

  if (!IconComponent) {
    return (
      <OutlineIcons.QuestionMarkCircleIcon
        style={{ width: size, height: size }}
        className={className}
      />
    );
  }

  return (
    <IconComponent
      style={{ width: size, height: size }}
      className={className}
    />
  );
}

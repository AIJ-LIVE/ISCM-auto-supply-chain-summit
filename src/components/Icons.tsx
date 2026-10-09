import type { ComponentType } from "react";
import {
  BsMotherboardFill,
  BsRocketTakeoffFill,
  BsCpuFill,
  BsEvFrontFill,
  BsHddNetworkFill,
  BsBuildingsFill,
  BsRecycle,
  BsGlobe2,
  BsPeopleFill,
  BsLightbulbFill,
} from "react-icons/bs";
import { FaHandshake, FaComments, FaTrophy, FaCompass } from "react-icons/fa6";

export const TRACK_ICONS: Record<string, ComponentType<{ className?: string }>> = {
  motherboard: BsMotherboardFill,
  rocket: BsRocketTakeoffFill,
  cpu: BsCpuFill,
  ev: BsEvFrontFill,
  network: BsHddNetworkFill,
  buildings: BsBuildingsFill,
  recycle: BsRecycle,
  globe: BsGlobe2,
  people: BsPeopleFill,
  bulb: BsLightbulbFill,
};

export const PILLAR_ICONS: Record<string, ComponentType<{ className?: string }>> = {
  handshake: FaHandshake,
  comments: FaComments,
  trophy: FaTrophy,
  compass: FaCompass,
};

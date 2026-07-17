import {
  Truck,
  Lifebuoy,
  BatteryCharging,
  Tire,
  GasPump,
  LockKey,
  Wrench,
  Drop,
} from "@phosphor-icons/react/ssr";
import type { IconProps } from "@phosphor-icons/react";
import type { ServiceIcon as ServiceIconName } from "@/lib/site";

const map: Record<ServiceIconName, React.ComponentType<IconProps>> = {
  Truck,
  Lifebuoy,
  BatteryCharging,
  Tire,
  GasPump,
  LockKey,
  Wrench,
  Drop,
};

export function ServiceIcon({
  name,
  ...props
}: { name: ServiceIconName } & IconProps) {
  const Icon = map[name];
  return <Icon {...props} />;
}

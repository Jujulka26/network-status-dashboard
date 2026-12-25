"use client"

import type { ElementType } from "react"
import { Cpu, HardDrive, MemoryStick, Router, Server, Thermometer, Users, Wifi, Activity } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import type { Device } from "@/lib/network-data"
import { cn } from "@/lib/utils"
import { useDashboardPreferences, type TranslationKey } from "./dashboard-preferences"

export const DEVICE_ICON: Record<Device["type"], ElementType> = {
  access_point: Wifi,
  switch: HardDrive,
  router: Router,
  server: Server,
}

export const DEVICE_TYPE_KEY: Record<Device["type"], TranslationKey> = {
  access_point: "accessPoint",
  switch: "switch",
  router: "router",
  server: "server",
}

export const STATUS_RING: Record<Device["status"], string> = {
  healthy: "border-emerald-400 shadow-emerald-400/30",
  degraded: "border-amber-400 shadow-amber-400/30",
  down: "border-red-400 shadow-red-400/30",
}

export const STATUS_DOT: Record<Device["status"], string> = {
  healthy: "bg-status-healthy",
  degraded: "bg-status-degraded",
  down: "bg-status-down",
}

export const STATUS_TEXT: Record<Device["status"], string> = {
  healthy: "text-status-healthy",
  degraded: "text-status-degraded",
  down: "text-status-down",
}

export const STATUS_ICON_TEXT: Record<Device["status"], string> = {
  healthy: "text-primary",
  degraded: "text-status-degraded",
  down: "text-status-down",
}

export const STATUS_BADGE: Record<Device["status"], string> = {
  healthy: "border-status-healthy text-status-healthy bg-status-healthy/10",
  degraded: "border-status-degraded text-status-degraded bg-status-degraded/10",
  down: "border-status-down text-status-down bg-status-down/10",
}

export function DeviceStatusBadge({
  status,
  label,
  description,
}: {
  status: Device["status"]
  label: string
  description?: string
}) {
  const badge = (
    <Badge variant="outline" className={cn("capitalize", STATUS_BADGE[status])}>
      {label}
    </Badge>
  )

  if (!description) return badge

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span className="inline-flex cursor-help">
          {badge}
        </span>
      </TooltipTrigger>
      <TooltipContent side="top" className="max-w-64">
        {description}
      </TooltipContent>
    </Tooltip>
  )
}

export function DeviceMetricGrid({ device }: { device: Device }) {
  const { t } = useDashboardPreferences()
  const metrics = [
    device.clients !== undefined ? { label: t("clients"), value: device.clients, icon: Users } : null,
    device.bandwidth ? { label: t("bandwidth"), value: `↑${device.bandwidth.up} ↓${device.bandwidth.down} Mbps`, icon: Activity } : null,
    device.cpu !== undefined ? { label: "CPU", value: `${device.cpu}%`, icon: Cpu } : null,
    device.memory !== undefined ? { label: t("memory"), value: `${device.memory}%`, icon: MemoryStick } : null,
    device.temperature !== undefined ? { label: t("temperature"), value: `${device.temperature}°C`, icon: Thermometer } : null,
  ].filter(Boolean) as { label: string; value: string | number; icon: ElementType }[]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
      {metrics.map(({ label, value, icon: Icon }) => (
        <div key={label} className="rounded-md border border-border bg-secondary/30 p-2">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Icon className="h-3.5 w-3.5" />
            <span>{label}</span>
          </div>
          <p className="mt-1 text-sm font-medium">{value}</p>
        </div>
      ))}
    </div>
  )
}

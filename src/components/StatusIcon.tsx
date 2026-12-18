import {
  CircleCheck,
  CirclePlay,
  TimerReset,
  CirclePause,
  OctagonX,
  type LucideIcon,
} from 'lucide-react'
import type { MediaStatus } from '../types/media'

const STATUS_ICONS: Record<MediaStatus, LucideIcon> = {
  completed: CircleCheck,
  in_progress: CirclePlay,
  backlog: TimerReset,
  paused: CirclePause,
  dropped: OctagonX,
}

interface StatusIconProps {
  status: MediaStatus
  className?: string
}

export default function StatusIcon({
  status,
  className = 'size-5 text-zinc-400',
}: StatusIconProps) {
  const Icon = STATUS_ICONS[status]
  return <Icon className={className} />
}

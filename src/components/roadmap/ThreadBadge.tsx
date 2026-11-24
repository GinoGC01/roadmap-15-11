import { Badge } from '../ui/Badge'
import { getThread } from '../../db'

interface ThreadBadgeProps {
  threadId: string
}

export function ThreadBadge({ threadId }: ThreadBadgeProps) {
  const thread = getThread(threadId)
  const short =
    threadId === 'sql'
      ? 'SQL'
      : threadId.startsWith('plataforma')
        ? 'Plataforma B2B'
        : threadId === 'testing'
          ? 'Testing'
          : threadId === 'redes'
            ? 'Redes'
            : threadId === 'matematica-justo-a-tiempo'
              ? 'Matemática'
              : threadId === 'modelo-propio-via-a'
                ? 'Modelo propio'
                : (thread?.name ?? threadId)

  return (
    <Badge variant="outline" title={thread?.description.text ?? threadId}>
      {short}
    </Badge>
  )
}

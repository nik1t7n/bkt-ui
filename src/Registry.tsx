import type { KeyboardEvent } from 'react'
import { Card, Pagination, Skeleton } from '@heroui/react'
import { Inbox, type LucideIcon } from 'lucide-react'

type PaginationProps = {
  label: string
  page: number
  pages: number
  pageSize: number
  total: number
  onPageChange: (page: number) => void
}

export function activateRegistryRow(event: KeyboardEvent<HTMLElement>, action: () => void) {
  if (event.key !== 'Enter' && event.key !== ' ') return
  event.preventDefault()
  action()
}

export function RegistryPagination({ label, page, pages, pageSize, total, onPageChange }: PaginationProps) {
  if (!total) return null
  const first = (page - 1) * pageSize + 1
  const last = Math.min(page * pageSize, total)

  return (
    <Pagination aria-label={`${label} pages`} size="sm" className="rounded-b-lg border-t border-slate-200 bg-slate-50/50 px-4 py-3">
      <Pagination.Summary>{first}–{last} of {total}</Pagination.Summary>
      <Pagination.Content>
        <Pagination.Item>
          <Pagination.Previous isDisabled={page <= 1} onPress={() => onPageChange(page - 1)}>
            <Pagination.PreviousIcon /> Previous
          </Pagination.Previous>
        </Pagination.Item>
        <Pagination.Item>
          <Pagination.Link isActive>{page}</Pagination.Link>
        </Pagination.Item>
        <Pagination.Item>
          <Pagination.Next isDisabled={page >= pages} onPress={() => onPageChange(page + 1)}>
            Next <Pagination.NextIcon />
          </Pagination.Next>
        </Pagination.Item>
      </Pagination.Content>
    </Pagination>
  )
}

export function RegistryEmpty({ title, children, icon: Icon = Inbox }: { title: string; children: string; icon?: LucideIcon }) {
  return (
    <Card className="items-center border-dashed py-12 text-center">
      <div className="rounded-full bg-emerald-50 p-3 text-emerald-700">
        <Icon aria-hidden="true" size={24} />
      </div>
      <Card.Header className="items-center gap-1">
        <Card.Title>{title}</Card.Title>
        <Card.Description className="max-w-sm">{children}</Card.Description>
      </Card.Header>
    </Card>
  )
}

export function RegistrySkeleton({ rows = 5, cols = 4 }: { rows?: number; cols?: number }) {
  return (
    <div className="w-full bg-white rounded-xl border border-slate-200 overflow-hidden p-4 space-y-3">
      <div className="flex justify-between items-center pb-2 border-b border-slate-100">
        <Skeleton className="h-6 w-1/4 rounded-md" />
        <Skeleton className="h-8 w-32 rounded-lg" />
      </div>
      {Array.from({ length: rows }).map((_, r) => (
        <div key={r} className="flex items-center gap-4 py-2">
          {Array.from({ length: cols }).map((_, c) => (
            <Skeleton key={c} className="h-5 flex-1 rounded" />
          ))}
        </div>
      ))}
    </div>
  )
}

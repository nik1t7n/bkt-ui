import { EmptyState, Pagination, Skeleton } from '@heroui/react'
import { Inbox, type LucideIcon } from 'lucide-react'

type PaginationProps = {
  label: string
  page: number
  pages: number
  pageSize: number
  total: number
  onPageChange: (page: number) => void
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
    <EmptyState className="bkt-empty-state-grid flex min-h-72 flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-slate-200 bg-white px-6 py-12 text-center">
      <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600">
        <Icon aria-hidden="true" size={24} />
      </div>
      <div className="space-y-1">
        <strong className="block text-sm text-slate-900">{title}</strong>
        <p className="max-w-sm text-xs text-slate-500">{children}</p>
      </div>
    </EmptyState>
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

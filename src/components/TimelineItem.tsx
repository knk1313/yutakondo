import { TextLink } from '@template/components/TextLink'
import type { Activity } from '@/types'
import { bodyText } from './layout'

type Props = {
    activity: Activity
}

function formatYearMonth(value: string): string {
    const [year, month] = value.split('-')
    return `${year}年${Number(month)}月`
}

function formatPeriod(period: Activity['period']): string {
    const { start, end } = period
    if (start && end) {
        if (start === end) return formatYearMonth(start)
        return `${formatYearMonth(start)} - ${formatYearMonth(end)}`
    }
    if (start && !end) return `${formatYearMonth(start)} - 現在`
    if (!start && end) return `- ${formatYearMonth(end)}`
    return ''
}

export function TimelineItem({ activity }: Props) {
    const isOngoing = !!activity.period.start && !activity.period.end
    const links = activity.links ?? []
    const tags = activity.tags ?? []

    return (
        <li
            data-reveal
            className="relative grid grid-cols-[1fr] gap-x-6 pb-12 pl-8 last:pb-0 sm:grid-cols-[var(--tl-axis)_1fr] sm:pl-0"
        >
            {/* 進行中は中抜き丸、終了済みは塗り丸 */}
            <span
                aria-hidden
                className={`absolute top-1.5 left-[5px] z-10 size-[11px] -translate-x-1/2 rounded-pill sm:left-[var(--tl-axis)] ${
                    isOngoing ? 'border-[1.5px] border-foreground bg-eggshell' : 'bg-foreground'
                }`}
            />

            <p className="text-label leading-label tracking-label whitespace-nowrap text-foreground-muted sm:pr-6 sm:text-right">
                {formatPeriod(activity.period)}
            </p>

            <div className="mt-1 sm:mt-0 sm:pl-6">
                <h3 className="text-[17px] leading-[25px] tracking-[0.01em]">{activity.title}</h3>
                <p className="text-label leading-label tracking-label text-foreground-muted">{activity.subtitle}</p>

                <p className={`mt-4 whitespace-pre-line ${bodyText}`}>{activity.description}</p>

                {links.length > 0 && (
                    <p className="mt-3 text-[13px] leading-[18px] text-foreground-muted">
                        関連リンク:{' '}
                        {links.map((link, index) => (
                            <span key={link.label}>
                                <TextLink href={link.url} target="_blank" rel="noopener noreferrer">
                                    {link.label}
                                </TextLink>
                                {index < links.length - 1 && '、'}
                            </span>
                        ))}
                    </p>
                )}

                {tags.length > 0 && (
                    <ul aria-label="使用技術" className="mt-4 flex flex-wrap gap-1.5">
                        {tags.map((tag) => (
                            <li
                                key={tag}
                                className="rounded-pill bg-surface px-2.5 py-1 text-[12px] leading-4 tracking-[0.01em] shadow-ring"
                            >
                                {tag}
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </li>
    )
}

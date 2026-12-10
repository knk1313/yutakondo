import type { Activity } from '@/types'
import { cell, frame, grid, sectionHeading, sectionY } from './layout'
import { TimelineItem } from './TimelineItem'

type Props = {
    activities: Activity[]
}

export function Activities({ activities }: Props) {
    return (
        <section id="activities" className={`scroll-mt-4 ${sectionY}`}>
            <div className={frame}>
                <div className={`${grid} gap-y-10`}>
                    <h2 data-reveal className={`col-span-12 lg:col-span-4 ${cell} ${sectionHeading}`}>
                        活動
                    </h2>
                    <ol className={`relative col-span-12 lg:col-span-8 ${cell}`}>
                        <span
                            aria-hidden
                            data-reveal-axis
                            className="absolute top-2 bottom-0 left-[calc(1rem+5px)] w-px bg-foreground/15 sm:left-[calc(1.25rem+var(--tl-axis))]"
                        />
                        {activities.map((activity, index) => (
                            <TimelineItem key={`${activity.title}-${index}`} activity={activity} />
                        ))}
                    </ol>
                </div>
            </div>
        </section>
    )
}

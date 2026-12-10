import { NavItem } from '@template/components/NavItem'
import { Activities } from '@/components/Activities'
import { Profile } from '@/components/Profile'
import { frame } from '@/components/layout'
import { activities } from '@/data/activities'
import { profile } from '@/data/profile'

const NAV_ITEMS = [
    { href: '#profile', label: 'プロフィール' },
    { href: '#activities', label: '活動' },
]

export default function Home() {
    return (
        <>
            <header className="relative z-10 h-16">
                <nav aria-label="サイト内ナビゲーション" className={`${frame} flex h-16 items-center`}>
                    {/* NavItem の内側余白（12px）を差し引いて、本文の左端に文字をそろえる */}
                    <ul className="ml-3 flex sm:ml-4">
                        {NAV_ITEMS.map((item) => (
                            <li key={item.href}>
                                <NavItem href={item.href}>{item.label}</NavItem>
                            </li>
                        ))}
                    </ul>
                </nav>
            </header>

            <main className="flex-1">
                <Profile profile={profile} />
                <Activities activities={activities} />
            </main>
        </>
    )
}

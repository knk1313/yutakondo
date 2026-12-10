import Image from 'next/image'
import { ArrowDown, Building2, FlaskConical, Cake, MapPin } from 'lucide-react'
import { Button } from '@template/components/Button'
import { CertItem } from '@template/components/CertItem'
import type { Profile as ProfileType } from '@/types'
import { GitHubMark } from './GitHubMark'
import { bodyText, cell, frame } from './layout'

type Props = {
    profile: ProfileType
}

function formatBirthYearMonth(value: string): string {
    if (!value) return ''
    const [year, month] = value.split('-')
    return `${year}年${Number(month)}月生まれ`
}

/** ヒーロー。テンプレートの hero（surface-card 地の2カラム）にプロフィールを載せる。 */
export function Profile({ profile }: Props) {
    const meta = [
        { icon: <Building2 />, label: '所属', value: profile.affiliation },
        { icon: <FlaskConical />, label: '研究室', value: profile.lab },
        { icon: <MapPin />, label: '居住地', value: profile.residence },
        { icon: <Cake />, label: '生年月', value: formatBirthYearMonth(profile.birthYearMonth) },
    ]

    return (
        // ヘッダー（高さ 64px）の裏まで地色を伸ばす
        <section id="profile" className="-mt-16 scroll-mt-0 bg-surface-card pt-16">
            <div className={`${frame} pt-16 pb-20 sm:pb-28 md:pt-20 lg:pt-24`}>
                <div className="grid grid-cols-1 gap-x-2 gap-y-8 px-2 sm:gap-x-3 sm:px-3 lg:grid-cols-2 lg:gap-y-10">
                    <div data-reveal className={`flex items-center gap-5 ${cell}`}>
                        <Image
                            src={profile.avatarSrc}
                            alt=""
                            width={72}
                            height={72}
                            priority
                            className="size-14 shrink-0 rounded-pill bg-surface object-cover shadow-ring sm:size-[72px]"
                        />
                        <h1 className="font-heading text-[26px] leading-8 font-light sm:text-[32px] sm:leading-9">
                            {profile.name.ja}
                        </h1>
                    </div>

                    {profile.bio && (
                        <p data-reveal className={`whitespace-pre-line ${bodyText} ${cell} lg:self-center`}>
                            {profile.bio}
                        </p>
                    )}

                    <div data-reveal className={`flex flex-col justify-end gap-4 ${cell}`}>
                        <div className="flex flex-wrap gap-2">
                            <Button
                                href={`https://github.com/${profile.githubLogin}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                icon={<GitHubMark />}
                            >
                                GitHub
                            </Button>
                            <Button href="#activities" variant="secondary" icon={<ArrowDown />}>
                                活動を見る
                            </Button>
                        </div>
                    </div>

                    <dl data-reveal className={`grid content-end gap-x-6 gap-y-4 sm:grid-cols-2 ${cell}`}>
                        {meta.map(({ icon, label, value }) => (
                            <div key={label}>
                                <dt className="sr-only">{label}</dt>
                                <dd>
                                    <CertItem icon={icon}>{value}</CertItem>
                                </dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>
        </section>
    )
}

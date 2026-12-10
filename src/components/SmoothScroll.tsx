'use client'

import Lenis from 'lenis'
import { useEffect } from 'react'

/**
 * ページ全体のスクロールに慣性をつける（Lenis）。
 *
 * - anchors: ページ内リンク（#profile など）への移動も Lenis で滑らかにする
 * - respectReducedMotion（既定で有効）: 視差効果を減らす設定の環境では補間せず、
 *   入力どおりにそのままスクロールする
 *
 * RevealOnScroll と同じく DOM を生やさない（return null）。
 */
export function SmoothScroll() {
    useEffect(() => {
        const lenis = new Lenis({ autoRaf: true, anchors: true })
        return () => lenis.destroy()
    }, [])

    return null
}

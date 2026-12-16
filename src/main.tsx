import { defineAddon } from '@pulsesync/addon-sdk'

import addonConfig from '../addon.config.mjs'
import { settings } from './settings'

// ── Константы ──────────────────────────────────────────────────────────────────

const STYLE_ID = 'ymcleanup-style'
const VIBE_BANNER_STYLE_ID = 'ymcleanup-vibe-banner-style'
const VERSION_STYLE_ID = 'ymcleanup-version-style'
const BLUR_STYLE_ID = 'ymcleanup-blur-style'
const BTN_ID = 'ymcleanup-vibe-btn'
const SWIPER_HIDDEN_CLASS = 'ps-swiper-hidden-left'
const STORAGE_KEY = 'ps_wheel_open'
const WHEEL_WIDTH = 320

// ── Вспомогательные функции ────────────────────────────────────────────────────

function setStyle(id: string, css: string): void {
    let el = document.getElementById(id) as HTMLStyleElement | null
    if (!el) {
        el = document.createElement('style')
        el.id = id
        document.head.appendChild(el)
    }
    el.textContent = css
}

function removeStyle(id: string): void {
    document.getElementById(id)?.remove()
}

// ── Построение общего CSS-блока ────────────────────────────────────────────────

function buildMainCSS(s: ReturnType<typeof settings.store>): string {
    const rules: string[] = []

    // Кнопка настроек
    if (s.hideSettingsButton) {
        rules.push(`nav[aria-label="Настройки"] { display: none !important; }`)
    }

    // Логотип Яндекс Музыки
    if (s.hideYandexLogo) {
        rules.push(`
use[href="/icons/sprite.svg#musicLogo"],
use[href="/icons/sprite.svg#musicLogoLeftRu"] { display: none !important; }
svg:has(use[href="/icons/sprite.svg#musicLogo"]),
svg:has(use[href="/icons/sprite.svg#musicLogoLeftRu"]) { display: none !important; }
.yvGpKZBZLwidMfMcVMR3,
.ygfy3HHHNs5lMz5mm4ON,
.CollectionPage_description__A3dny,
.NavbarDesktop_logo__Z4jGx { display: none !important; }`)
    }

    // Футер
    if (s.hideFooter) {
        rules.push(`
footer.Footer_root__ugyur {
    visibility: hidden !important;
    height: 5px !important;
    min-height: unset !important;
    overflow: hidden !important;
}`)
    }

    // Миниплеер
    if (s.hideMiniPlayer) {
        rules.push(`button[aria-label="miniplayer"] { display: none !important; }`)
    }

    // UGC-иконка
    if (s.hideUGCIcon) {
        rules.push(`[data-test-id="UGC_TRACK_ICON"] { display: none !important; }`)
    }

    return rules.join('\n')
}

// ── Баннер Моей волны ──────────────────────────────────────────────────────────

function buildVibeBannerCSS(hide: boolean): string {
    return hide ? `.MainPage_actionsBar__agoxp { display: none !important; }` : ''
}

// ── Версия ─────────────────────────────────────────────────────────────────────

function buildVersionCSS(s: ReturnType<typeof settings.store>): string {
    if (s.hideVersion) {
        return `
.MainPage_beta__y32vb,
.MainPage_beta_withReleaseNotes__WOjUk { display: none !important; }`
    }

    if (!s.moveVersion) return ''

    const opacity = s.versionOpacity / 100
    let verticalCSS: string
    if (s.versionPosition === 2) {
        verticalCSS = 'top: 50% !important; transform: translateY(-50%) !important;'
    } else if (s.versionPosition === 3) {
        verticalCSS = 'top: auto !important; bottom: 16px !important;'
    } else {
        verticalCSS = s.hideVibeBanner ? 'top: 46px !important;' : 'top: 100px !important;'
    }

    return `
.MainPage_beta__y32vb,
.MainPage_beta_withReleaseNotes__WOjUk {
    position: fixed !important;
    left: auto !important;
    right: 15px !important;
    ${verticalCSS}
    opacity: ${opacity} !important;
}`
}

// ── Размытие имени и аватара ───────────────────────────────────────────────────

function buildBlurCSS(enable: boolean): string {
    if (!enable) return ''
    return `
.UserProfile_userName__PTRuJ { filter: blur(7px) !important; }
.UserID-Avatar-Image { filter: blur(7px) !important; clip-path: circle(50%) !important; }`
}

// ── Кнопка сворачивания навбара ────────────────────────────────────────────────

function applyCollapseButton(hide: boolean): void {
    const btn = document.querySelector<HTMLElement>('.NavbarDesktop_collapseButton__XQh9d')
    if (!btn) return
    if (hide) {
        btn.style.setProperty('display', 'none', 'important')
    } else {
        btn.style.removeProperty('display')
    }
}

// ── Колесо Моей волны ──────────────────────────────────────────────────────────

function getWheelEl(): Element | null {
    return (
        document.querySelector('.swiper.VibePage_wheel__E_p8_') ||
        document.querySelector('.swiper[class*="VibePage_wheel"]')
    )
}

function getMetaEl(): HTMLElement | null {
    return document.querySelector<HTMLElement>('[class*="VibePage_meta"]')
}

function getNavbarWidth(): number {
    const el =
        document.querySelector<HTMLElement>('.NavbarDesktop_root__scYzp') ||
        document.querySelector<HTMLElement>('[class*="NavbarDesktop_root"]')
    return el ? el.getBoundingClientRect().width : 60
}

function isWheelOpen(swiper: Element): boolean {
    return !swiper.classList.contains(SWIPER_HIDDEN_CLASS)
}

function saveWheelState(open: boolean): void {
    localStorage.setItem(STORAGE_KEY, open ? 'true' : 'false')
}

function loadWheelState(): boolean {
    return localStorage.getItem(STORAGE_KEY) === 'true'
}

function updateNavbarVar(): void {
    document.documentElement.style.setProperty('--ps-navbar-width', getNavbarWidth() + 'px')
}

function updateBtnPosition(): void {
    const avatar =
        document.querySelector<HTMLElement>('.NavbarDesktopUserWidget_userProfileContainer__ha3Tm') ||
        document.querySelector<HTMLElement>('[class*="NavbarDesktopUserWidget_userProfileContainer"]')
    if (avatar) {
        const rect = avatar.getBoundingClientRect()
        const fromBottom = window.innerHeight - (rect.top + rect.height / 2) - 24
        document.documentElement.style.setProperty('--ps-btn-bottom', fromBottom + 'px')
    }
}

function updateVibeLayout(): void {
    const swiper = getWheelEl()
    const meta = getMetaEl()
    if (!meta) return
    const open = swiper ? isWheelOpen(swiper) : false
    if (open) {
        meta.style.marginLeft = WHEEL_WIDTH + 'px'
        meta.style.width = `calc(100% - ${WHEEL_WIDTH}px)`
        meta.style.maxWidth = `calc(100% - ${WHEEL_WIDTH}px)`
        document.documentElement.style.setProperty('--ps-btn-offset', WHEEL_WIDTH / 2 + 'px')
    } else {
        meta.style.marginLeft = ''
        meta.style.width = ''
        meta.style.maxWidth = ''
        document.documentElement.style.setProperty('--ps-btn-offset', '0px')
    }
}

function applyWheelState(swiper: Element, open: boolean): void {
    swiper.classList.toggle(SWIPER_HIDDEN_CLASS, !open)
    updateVibeLayout()
}

function initVibeWheel(): void {
    const swiper = getWheelEl()
    if (!swiper) return

    applyWheelState(swiper, loadWheelState())

    if (document.getElementById(BTN_ID)) {
        updateVibeLayout()
        return
    }

    const btn = document.createElement('button')
    btn.id = BTN_ID
    btn.type = 'button'
    btn.className =
        'cpeagBA1_PblpJn8Xgtv iJVAJMgccD4vj4E4o068 zIMibMuH7wcqUoW7KH1B IlG7b1K0AD7E7AMx6F5p nHWc2sto1C6Gm0Dpw_l0 C_QGmfTz6UFX93vfPt6Z qU2apWBO1yyEK0lZ3lPO kc5CjvU5hT9KEj0iTt3C VibeSettings_toggleSettingsButton__j6fIU'
    btn.setAttribute('aria-label', 'Настроить Мою волну')
    btn.innerHTML =
        '<span class="JjlbHZ4FaP9EAcR_1DxF"><svg class="J9wTKytjOWG73QMoN5WP elJfazUBui03YWZgHCbW l3tE1hAMmBj2aoPPwU08" focusable="false" aria-hidden="true"><use xlink:href="/icons/sprite.svg#filter_xxs"></use></svg><span class="_MWOVuZRvUQdXKTMcOPx tk7ahHRDYXJMMB879KUA _3_Mxw7Si7j2g4kWjlpR">Настроить</span></span>'

    btn.addEventListener('click', () => {
        const current = getWheelEl()
        if (!current) return
        current.classList.toggle(SWIPER_HIDDEN_CLASS)
        saveWheelState(isWheelOpen(current))
        updateVibeLayout()
    })

    const profileContainer =
        document.querySelector<HTMLElement>('.NavbarDesktopUserWidget_userProfileContainer__ha3Tm') ||
        document.querySelector<HTMLElement>('[class*="NavbarDesktopUserWidget_userProfileContainer"]')
    if (profileContainer?.parentNode) {
        profileContainer.parentNode.insertBefore(btn, profileContainer)
    } else {
        const anchor =
            document.querySelector('[class*="VibePage_playerBlock"]') ||
            document.querySelector('.VibePage_words__39Mii')
        if (anchor?.parentNode) {
            anchor.parentNode.insertBefore(btn, anchor.nextSibling)
        } else {
            getMetaEl()?.appendChild(btn)
        }
    }
}

function buildVibeWheelCSS(hideWheel: boolean): string {
    if (!hideWheel) return ''
    return `
.swiper.VibePage_wheel__E_p8_,
.swiper[class*="VibePage_wheel"] {
    position: fixed !important;
    top: 0 !important;
    left: var(--ps-navbar-width, 60px) !important;
    width: ${WHEEL_WIDTH}px !important;
    height: 100% !important;
    transform: translateX(calc(-100% - var(--ps-navbar-width, 60px))) !important;
    transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1) !important;
    z-index: 100 !important;
}
.swiper.VibePage_wheel__E_p8_:not(.ps-swiper-hidden-left),
.swiper[class*="VibePage_wheel"]:not(.ps-swiper-hidden-left) {
    transform: translateX(0) !important;
}
[class*="VibePage_root"] { position: relative !important; }
.swiper.VibePage_wheel__E_p8_.ps-swiper-hidden-left,
.swiper[class*="VibePage_wheel"].ps-swiper-hidden-left {
    visibility: hidden !important;
    pointer-events: none !important;
}
[class*="VibePage_meta"] {
    transition: margin-left 0.28s cubic-bezier(0.22, 1, 0.36, 1),
                width 0.28s cubic-bezier(0.22, 1, 0.36, 1),
                max-width 0.28s cubic-bezier(0.22, 1, 0.36, 1) !important;
}
div:has(> .VibePage_meta__kWwRE) { display: flex !important; justify-content: center !important; }
.VibePage_meta__kWwRE {
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    max-width: 700px !important;
    width: 100% !important;
}
.VibePage_context__CoYut { align-self: center !important; }
.VibePage_entityMeta__dhDch { width: 100% !important; display: flex !important; justify-content: center !important; }
.VibePage_textContainer__odK0M { text-align: center !important; }
.VibePage_playerBlock__b6ZRu { width: 100% !important; }
.VibePage_words__39Mii { display: flex !important; justify-content: center !important; width: 100% !important; }
.VibeArtistCover_cover__AEtTV { display: none !important; }
.VibeDynamicArtists_root__Wbigy {
    --dynamic-font-size: 96px !important;
    --dynamic-line-height: 1.1 !important;
    min-height: 200px !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    margin-top: 5px !important;
}
.VibeDynamicArtists_root__Wbigy .VibePage_text__sPFhf,
.VibeDynamicArtists_root__Wbigy span,
.VibeDynamicArtists_root__Wbigy a {
    font-size: var(--dynamic-font-size) !important;
    line-height: var(--dynamic-line-height) !important;
    text-align: center !important;
}
.SeparatedArtists_root_variant_breakWord__1sziE { text-align: center !important; justify-content: center !important; }
#ymcleanup-vibe-btn {
    display: flex !important;
    position: fixed !important;
    bottom: var(--ps-btn-bottom, 16px) !important;
    left: calc(51.5% + var(--ps-btn-offset, 0px)) !important;
    transform: translateX(-50%) !important;
    cursor: pointer !important;
    z-index: 200 !important;
    margin: 0 !important;
    transition: left 0.28s cubic-bezier(0.22, 1, 0.36, 1) !important;
}`
}

// ── Главный аддон ──────────────────────────────────────────────────────────────

export default defineAddon({
    id: addonConfig.id,
    name: addonConfig.name,
    settings,

    start(api) {
        let destroyed = false

        // Текущие значения настроек
        let s = settings.store

        // Применить все стили разом
        function applyAll(): void {
            setStyle(STYLE_ID, buildMainCSS(s) + '\n' + buildVibeWheelCSS(s.hideVibeWheel))
            setStyle(VIBE_BANNER_STYLE_ID, buildVibeBannerCSS(s.hideVibeBanner))
            setStyle(VERSION_STYLE_ID, buildVersionCSS(s))
            setStyle(BLUR_STYLE_ID, buildBlurCSS(s.blurNameAvatar))
            applyCollapseButton(s.hideCollapseButton)

            if (s.hideVibeWheel) {
                updateNavbarVar()
                updateBtnPosition()
                setTimeout(initVibeWheel, 500)
                setTimeout(initVibeWheel, 2000)
            } else {
                document.getElementById(BTN_ID)?.remove()
            }
        }

        // Подписка на изменения настроек
        const unsubSettings = api.settings?.onChange(() => {
            if (destroyed) return
            s = settings.store
            applyAll()
        })

        // MutationObserver: восстанавливает кнопку сворачивания и колесо при SPA-навигации
        let lastUrl = location.href
        const observer = new MutationObserver(() => {
            if (destroyed) return
            applyCollapseButton(s.hideCollapseButton)

            if (s.hideVibeWheel) {
                updateNavbarVar()
                updateBtnPosition()
                const swiper = getWheelEl()
                if (swiper && !document.getElementById(BTN_ID)) initVibeWheel()
            }

            // SPA-навигация
            if (location.href !== lastUrl) {
                lastUrl = location.href
                setTimeout(() => {
                    if (destroyed) return
                    document.getElementById(BTN_ID)?.remove()
                    if (s.hideVibeWheel) initVibeWheel()
                }, 800)
            }
        })

        observer.observe(document.documentElement, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ['style', 'class'],
        })

        const onResize = (): void => {
            updateNavbarVar()
            updateBtnPosition()
            updateVibeLayout()
        }
        window.addEventListener('resize', onResize)

        // Первичное применение
        applyAll()

        return () => {
            destroyed = true
            observer.disconnect()
            window.removeEventListener('resize', onResize)
            unsubSettings?.()
            removeStyle(STYLE_ID)
            removeStyle(VIBE_BANNER_STYLE_ID)
            removeStyle(VERSION_STYLE_ID)
            removeStyle(BLUR_STYLE_ID)
            document.getElementById(BTN_ID)?.remove()
        }
    },
})

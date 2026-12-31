export const NAVBAR_HIDDEN_ATTRIBUTE = 'data-ymcleanup-navbar-hidden'
const BUTTON_ID = 'ymcleanup-navbar-toggle'
const STORAGE_KEY = 'ymcleanup.navbarHidden'

export function clearSavedNavbarState(): void {
    localStorage.removeItem(STORAGE_KEY)
}

export function startNavbarToggle(): () => void {
    const root = document.documentElement
    const button = document.createElement('button')
    const style = document.createElement('style')
    let hidden = localStorage.getItem(STORAGE_KEY) === 'true'
    let frame = 0

    style.id = 'ymcleanup-navbar-toggle-style'
    style.textContent = `
        html[${NAVBAR_HIDDEN_ATTRIBUTE}][${NAVBAR_HIDDEN_ATTRIBUTE}] [class*="Navbar_root"],
        html[${NAVBAR_HIDDEN_ATTRIBUTE}][${NAVBAR_HIDDEN_ATTRIBUTE}] .ps-mwt-sidebar {
            display: none !important;
        }
        html[${NAVBAR_HIDDEN_ATTRIBUTE}][${NAVBAR_HIDDEN_ATTRIBUTE}] [class*="CommonLayout_root"]:has([class*="CommonLayout_desktopNavbarContainer"]) {
            grid-template-columns: 0 minmax(0, 1fr) !important;
            column-gap: 0 !important;
        }
        html[${NAVBAR_HIDDEN_ATTRIBUTE}] {
            --ps-navbar-width: 0px !important;
        }
        #${BUTTON_ID} {
            -webkit-app-region: no-drag;
            display: flex;
            align-items: center;
            justify-content: center;
            flex: 0 0 46px;
            width: 46px;
            height: 32px;
            padding: 0;
            border: 0;
            background: transparent;
            color: var(--ym-controls-color-primary-text-enabled_variant, #e6e6e6);
            cursor: pointer;
        }
        #${BUTTON_ID}:hover { background: #ffffff1a; }
        #${BUTTON_ID}:focus-visible { outline: 2px solid currentColor; outline-offset: -3px; }
    `
    document.head.append(style)

    button.id = BUTTON_ID
    button.type = 'button'
    button.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/><path data-sidebar-arrow/></svg>'
    const arrow = button.querySelector('[data-sidebar-arrow]')

    function update(): void {
        root.toggleAttribute(NAVBAR_HIDDEN_ATTRIBUTE, hidden)
        const label = hidden ? 'Показать навбар' : 'Скрыть навбар'
        button.title = label
        button.setAttribute('aria-label', label)
        button.setAttribute('aria-pressed', String(hidden))
        arrow?.setAttribute('d', hidden ? 'm13 9 3 3-3 3' : 'm15 9-3 3 3 3')
    }

    function onClick(): void {
        hidden = !hidden
        update()
        localStorage.setItem(STORAGE_KEY, String(hidden))
    }

    function mount(): void {
        frame = 0
        const titleBar = document.querySelector('[class*="TitleBar_root"]')
        if (!titleBar) return

        const settingsButton = titleBar.querySelector(':scope > button[aria-label="Настройки мода"]')
        if (button.parentElement !== titleBar || (settingsButton && button.nextElementSibling !== settingsButton)) {
            titleBar.insertBefore(button, settingsButton ?? titleBar.firstChild)
        }
    }

    const observer = new MutationObserver(() => {
        if (!frame) frame = requestAnimationFrame(mount)
    })
    observer.observe(root, { childList: true, subtree: true })
    button.addEventListener('click', onClick)
    update()
    mount()

    return () => {
        observer.disconnect()
        cancelAnimationFrame(frame)
        button.removeEventListener('click', onClick)
        button.remove()
        style.remove()
        root.removeAttribute(NAVBAR_HIDDEN_ATTRIBUTE)
    }
}

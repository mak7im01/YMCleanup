import { defineAddonSettings, SettingType } from '@pulsesync/addon-sdk'

export const settings = defineAddonSettings([
    {
        title: 'Навбар',
        items: {
            hideSettingsButton: {
                type: SettingType.BOOLEAN,
                name: 'Скрыть кнопку «Настройки»',
                description: 'Скрывает кнопку перехода в настройки в боковом меню',
                default: true,
            },
            hideYandexLogo: {
                type: SettingType.BOOLEAN,
                name: 'Скрыть логотип Яндекс Музыки',
                description: 'Скрывает цветной логотип Яндекс Музыки в боковом меню',
                default: true,
            },
            hideCollapseButton: {
                type: SettingType.BOOLEAN,
                name: 'Скрыть кнопку сворачивания меню',
                description: 'Скрывает кнопку сворачивания бокового меню',
                default: false,
            },
        },
    },
    {
        title: 'Интерфейс',
        items: {
            hideFooter: {
                type: SettingType.BOOLEAN,
                name: 'Скрыть футер',
                description: 'Скрывает нижнюю панель (футер) на главной странице',
                default: true,
            },
            hideMiniPlayer: {
                type: SettingType.BOOLEAN,
                name: 'Скрыть миниплеер',
                description: 'Скрывает кнопку миниплеера в заголовке окна',
                default: true,
            },
            hideUGCIcon: {
                type: SettingType.BOOLEAN,
                name: 'Скрыть UGC-иконку',
                description: 'Скрывает иконку «Этот трек можете слушать только вы»',
                default: true,
            },
        },
    },
    {
        title: 'Моя волна',
        items: {
            hideVibeWheel: {
                type: SettingType.BOOLEAN,
                name: 'Скрыть колесо настройки',
                description: 'Скрывает колесо настройки Моей волны, добавляет кнопку для его показа',
                default: true,
            },
            hideVibeBanner: {
                type: SettingType.BOOLEAN,
                name: 'Скрыть баннер на странице Моей волны',
                description: 'Скрывает информационный баннер в правом верхнем углу страницы Моей волны',
                default: true,
            },
        },
    },
    {
        title: 'Версия',
        items: {
            hideVersion: {
                type: SettingType.BOOLEAN,
                name: 'Скрыть номер версии',
                description: 'Полностью скрывает плашку с номером версии',
                default: false,
            },
            moveVersion: {
                type: SettingType.BOOLEAN,
                name: 'Переместить номер версии',
                description: 'Переносит плашку версии в правый угол экрана',
                default: true,
            },
            versionPosition: {
                type: SettingType.SELECT,
                name: 'Положение версии',
                description: 'Вертикальное положение плашки версии',
                default: 1,
                options: [
                    { value: 1, label: 'Вверху' },
                    { value: 2, label: 'По центру' },
                    { value: 3, label: 'Внизу' },
                ],
            },
            versionOpacity: {
                type: SettingType.NUMBER,
                name: 'Прозрачность версии',
                description: 'Прозрачность плашки версии (0 — невидима, 100 — полностью видна)',
                default: 100,
                min: 0,
                max: 100,
                step: 5,
            },
        },
    },
    {
        title: 'Приватность',
        items: {
            blurNameAvatar: {
                type: SettingType.BOOLEAN,
                name: 'Размыть имя и аватар',
                description: 'Размывает имя пользователя и аватарку (удобно для скриншотов)',
                default: false,
            },
        },
    },
])

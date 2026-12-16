const addonConfig = {
    id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
    directoryName: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
    name: 'YMCleanup',
    description: 'Скрывает и настраивает элементы интерфейса Яндекс Музыки: настройки, футер, лого, миниплеер, UGC-иконку, колесо Моей волны, версию и другое',
    version: '1.0.0',
    author: ['dobryjigrok', 'dieugh', 'diram1x'],
    type: 'web-addon',
    image: 'Assets/logo.png',
    banner: 'Assets/banner.png',
    libraryLogo: 'Assets/logo.png',
    tags: ['ui', 'hide', 'cleanup', 'navbar', 'utility'],
    dependencies: [],
    allowedUrls: [],
    supportedVersions: [],
    cssScope: 'global',
    requirements: {
        minHostApi: 1,
        capabilities: ['lifecycle-v1', 'typed-settings-v1'],
    },
}

export default addonConfig

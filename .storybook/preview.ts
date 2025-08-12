import type { Preview } from '@storybook/vue3-vite'

import '/inertia/css/normalize.css'
import '/inertia/css/theme.css'
import '/inertia/css/style.css'
import '/inertia/css/preview.css'

const preview: Preview = {
    parameters: {
        controls: {
            matchers: {
                color: /(background|color)$/i,
                date: /Date$/i,
            },
        },
        a11y: {
            test: 'todo',
        },
    },
    tags: ['autodocs'],
}

export default preview

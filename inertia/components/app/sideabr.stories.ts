import type { Meta, StoryObj } from '@storybook/vue3-vite'

import Sidebar from './sidebar.vue'

const meta: Meta<typeof Sidebar> = {
    title: 'App/Sidebar',
    component: Sidebar,
    parameters: {
        layout: 'fullscreen',
    },
}
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

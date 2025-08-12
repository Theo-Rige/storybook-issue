import type { Meta, StoryObj } from '@storybook/vue3-vite'

import Drawer from './drawer.vue'

const meta: Meta<typeof Drawer> = {
    title: 'App/Drawer',
    component: Drawer,
    argTypes: {
        label: {
            control: 'text',
        },
        title: {
            control: 'text',
        },
        tabs: {
            control: 'object',
        },
    },
    args: {
        label: 'Ouvrir le drawer',
        title: 'Titre du drawer',
    },
}
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithTabs: Story = {
    render: (args) => ({
        components: { Drawer },
        setup() {
            return { args }
        },
        template: `
        <Drawer v-bind="args">
            <template #tab-1>
                <div>Contenu de l'onglet 1</div>
            </template>
            <template #tab-2>
                <div>Contenu de l'onglet 2</div>
            </template>
            <template #tab-3>
                <div>Contenu de l'onglet 3</div>
            </template>
        </Drawer>
        `,
    }),
    args: {
        title: 'Drawer avec des onglets',
        label: 'Ouvrir le drawer avec des onglets',
        tabs: [
            { key: 'tab-1', title: 'Premier onglet' },
            { key: 'tab-2', title: 'Deuxième onglet' },
            { key: 'tab-3', title: 'Troisième onglet' },
        ],
    },
}

export const WithSteps: Story = {
    render: (args) => ({
        components: { Drawer },
        setup() {
            return { args }
        },
        template: `
        <Drawer v-bind="args">
            <template #step-1>
                <div>Contenu de l'étape 1</div>
            </template>
            <template #step-2>
                <div>Contenu de l'étape 2</div>
            </template>
            <template #step-3>
                <div>Contenu de l'étape 3</div>
            </template>
        </Drawer>
        `,
    }),
    args: {
        title: 'Drawer avec des étapes',
        label: 'Ouvrir le drawer avec des étapes',
        steps: [
            { key: 'step-1', title: 'Première étape' },
            { key: 'step-2', title: 'Deuxième étape' },
            { key: 'step-3', title: 'Troisième étape' },
        ],
    },
}

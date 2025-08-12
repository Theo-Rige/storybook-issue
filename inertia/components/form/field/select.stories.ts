import type { Meta, StoryObj } from '@storybook/vue3-vite'

import SelectField from './select.vue'

const meta: Meta<typeof SelectField> = {
    title: 'Form/Field/Select',
    component: SelectField,
    argTypes: {
        label: {
            control: 'text',
        },
        items: {
            control: 'object',
        },
        helpMessage: {
            type: 'string',
            control: 'text',
        },
        errorMessage: {
            type: 'string',
            control: 'text',
        },
    },
    args: {
        label: 'Some label',
        items: ['React', 'Solid', 'Vue', 'Svelte'],
    },
}
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

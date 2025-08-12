import type { Meta, StoryObj } from '@storybook/vue3-vite'

import TextareaField from './input.vue'

const meta: Meta<typeof TextareaField> = {
    title: 'Form/Field/Textarea',
    component: TextareaField,
    argTypes: {
        label: {
            control: 'text',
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
    },
}
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

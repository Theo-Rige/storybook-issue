import type { Meta, StoryObj } from '@storybook/vue3-vite'

import InputField from './input.vue'

const meta: Meta<typeof InputField> = {
    title: 'Form/Field/Input',
    component: InputField,
    argTypes: {
        label: {
            control: 'text',
        },
        type: {
            type: 'string',
            control: 'select',
            options: ['text', 'email', 'password', 'number', 'search'],
            table: {
                defaultValue: { summary: 'text' },
            },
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

export const Text: Story = {}

export const WithHelpMessage: Story = {
    args: {
        helpMessage: 'This is a help message.',
    },
}

export const WithErrorMessage: Story = {
    args: {
        errorMessage: 'This is an error message.',
    },
}

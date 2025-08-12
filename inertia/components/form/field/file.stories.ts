import type { Meta, StoryObj } from '@storybook/vue3-vite'

import FieldFile from './file.vue'

const meta: Meta<typeof FieldFile> = {
    title: 'Form/Field/File',
    component: FieldFile,
    argTypes: {
        label: {
            type: 'string',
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
}
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithRules: Story = {
    args: {
        maxFiles: 3,
        maxFileSize: 5 * 1024 * 1024,
        accept: '.pdf, .jpg, .jpeg, .png',
    },
}

export const WithHelpMessage: Story = {
    args: {
        helpMessage: 'This is some helper text.',
    },
}

export const WithErrorMessage: Story = {
    args: {
        errorMessage: 'This is an error message.',
    },
}

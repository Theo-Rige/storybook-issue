<script lang="ts" setup>
import { FieldInput, type FieldInputProps } from '@ark-ui/vue/field'
import Field from './index.vue'

defineOptions({
    inheritAttrs: false,
})

const { type = 'text' } = defineProps<{
    label?: string
    type?: FieldInputProps['type']
    helpMessage?: string
    errorMessage?: string
}>()
</script>

<template>
    <Field :errorMessage :helpMessage :label>
        <FieldInput :type v-bind="$attrs" />
    </Field>
</template>

<style lang="scss" scoped>
[data-scope='field'][data-part='input'] {
    height: 40px;
    padding: 0 12px;
    border-radius: var(--radius);
    border: 1px solid var(--border-primary);
    outline: 4px solid transparent;
    transition-property: border-color, outline-color;
    transition-duration: 0.2s;
    transition-timing-function: ease-in-out;

    &::placeholder {
        color: var(--text-quaternary);
    }

    &:focus,
    &:focus-visible {
        outline: 4px solid rgb(from var(--border-primary) r g b / 0.5);
        border-color: var(--border-brand-primary);
    }

    &:disabled {
        background: var(--background-tertiary);
    }

    &:user-invalid,
    &[data-invalid] {
        border-color: var(--border-error-primary);

        &:focus,
        &:focus-visible {
            outline: 4px solid rgb(from var(--border-error-primary) r g b / 0.5);
        }
    }
}
</style>

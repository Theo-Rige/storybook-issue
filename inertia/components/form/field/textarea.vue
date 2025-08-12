<script lang="ts" setup>
import { FieldTextarea } from '@ark-ui/vue/field'
import Field from './index.vue'

defineOptions({
    inheritAttrs: false,
})

defineProps<{
    label?: string
    helpMessage?: string
    errorMessage?: string
}>()
</script>

<template>
    <Field :errorMessage :helpMessage :label>
        <FieldTextarea v-bind="$attrs" />
    </Field>
</template>

<style lang="scss" scoped>
[data-scope='field'][data-part='textarea'] {
    min-height: 40px;
    padding: 10px 12px;
    field-sizing: content;
    resize: none;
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

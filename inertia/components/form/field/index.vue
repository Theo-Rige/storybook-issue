<script lang="ts" setup>
import { computed } from 'vue'
import { FieldErrorText, FieldHelperText, FieldLabel, FieldRoot } from '@ark-ui/vue/field'

const { errorMessage } = defineProps<{
    label?: string
    helpMessage?: string
    errorMessage?: string
}>()

const invalid = computed(() => typeof errorMessage !== 'undefined')
</script>

<template>
    <FieldRoot :invalid>
        <FieldLabel v-if="label">{{ label }}</FieldLabel>
        <slot />
        <FieldErrorText>{{ errorMessage }}</FieldErrorText>
        <FieldHelperText v-if="!errorMessage && helpMessage">{{ helpMessage }}</FieldHelperText>
    </FieldRoot>
</template>

<style lang="scss" scoped>
[data-scope='field'][data-part='root'] {
    display: flex;
    flex-direction: column;
    gap: 8px;

    [data-part='error-text'] {
        color: var(--text-error-primary);
        font-size: 0.875rem;
    }

    [data-part='helper-text'] {
        color: var(--text-quaternary);
        font-size: 0.875rem;
    }
}

:deep([data-part='label']) {
    color: var(--text-secondary);
    font-size: 0.875rem;
    font-weight: 500;
}
</style>

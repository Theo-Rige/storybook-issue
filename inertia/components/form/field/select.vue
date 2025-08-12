<script lang="ts" setup>
import {
    SelectRoot,
    createListCollection,
    SelectLabel,
    SelectControl,
    SelectTrigger,
    SelectValueText,
    SelectIndicator,
    SelectClearTrigger,
    SelectPositioner,
    SelectContent,
    SelectItemGroup,
    SelectItemGroupLabel,
    SelectItem,
    SelectItemText,
    SelectItemIndicator,
    SelectHiddenSelect,
    type CollectionItem,
} from '@ark-ui/vue/select'
import { PhCaretUpDown } from '@phosphor-icons/vue'
import Field from './index.vue'

defineProps<{
    label?: string
    items: CollectionItem[]
    helpMessage?: string
    errorMessage?: string
}>()

// const collection = createListCollection({ items })

const collection = createListCollection({
    items: ['React', 'Solid', 'Vue', 'Svelte'],
})
</script>

<template>
    <Field :errorMessage :helpMessage>
        <SelectRoot :collection="collection">
            <SelectLabel v-if="label">{{ label }}</SelectLabel>
            <SelectControl>
                <SelectTrigger>
                    <SelectValueText placeholder="Select a Framework" />
                    <SelectIndicator><PhCaretUpDown /></SelectIndicator>
                </SelectTrigger>
            </SelectControl>
            <Teleport to="body">
                <SelectPositioner>
                    <SelectContent>
                        <SelectItem v-for="item in collection.items" :key="item" :item="item">
                            <SelectItemText>{{ item }}</SelectItemText>
                            <SelectItemIndicator>✓</SelectItemIndicator>
                        </SelectItem>
                    </SelectContent>
                </SelectPositioner>
            </Teleport>
            <SelectHiddenSelect />
        </SelectRoot>
    </Field>
</template>

<style lang="scss" scoped>
[data-scope='select'][data-part='root'] {
    display: flex;
    flex-direction: column;
    gap: 8px;

    [data-part='trigger'] {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 24px;
        height: 40px;
        padding: 0 12px;
        border-radius: var(--radius);
        border: 1px solid var(--border-primary);
        outline: 4px solid transparent;
        background: var(--background-primary);
        transition-property: border-color, outline-color;
        transition-duration: 0.2s;
        transition-timing-function: ease-in-out;

        [data-part='indicator'] {
            color: var(--foreground-quaternary);
        }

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
}

[data-scope='select'][data-part='positioner'] {
    [data-part='content'] {
        flex-direction: column;
        gap: 8px;
        width: var(--reference-width);
        padding: 12px;
        border-radius: var(--radius);
        border: 1px solid var(--border-primary);
        background: var(--background-primary);

        [data-part='item'] {
            display: flex;
            align-items: center;
            justify-content: space-between;
        }

        &:not([hidden]) {
            display: flex;
        }
    }
}
</style>

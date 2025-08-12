<script lang="ts" setup>
import { TabContent, TabIndicator, TabList, TabsRoot, TabTrigger } from '@ark-ui/vue/tabs'

defineProps<{
    tabs: { key: string; title: string }[]
}>()
</script>

<template>
    <TabsRoot v-if="tabs" :defaultValue="tabs[0].key">
        <TabList>
            <TabTrigger v-for="tab in tabs" :key="tab.key" :value="tab.key">
                {{ tab.title }}
            </TabTrigger>

            <TabIndicator />
        </TabList>

        <TabContent v-for="tab in tabs" :key="tab.key" :value="tab.key">
            <slot :name="tab.key" />
        </TabContent>
    </TabsRoot>
</template>

<style lang="scss" scoped>
[data-scope='tabs'][data-part='root'] {
    [data-part='list'] {
        position: relative;
        display: flex;
        align-items: center;
        gap: 40px;
        padding: 0 24px;
        border-bottom: 1px solid var(--border-secondary);

        [data-part='trigger'] {
            padding: 12px 0;
            color: var(--text-tertiary);
            font-size: 0.875rem;
            font-weight: 700;
            border: unset;
            background: unset;
            transition: color 0.2s ease-in-out;

            &[data-selected] {
                color: var(--text-primary);
            }
        }

        [data-part='indicator'] {
            width: var(--width);
            height: 1px;
            bottom: -1px;
            background: var(--border-brand-primary);
        }
    }

    [data-part='content'] {
        padding: 24px;
    }
}
</style>

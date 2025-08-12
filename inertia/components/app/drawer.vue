<script lang="ts" setup>
import {
    DialogBackdrop,
    DialogCloseTrigger,
    DialogContent,
    DialogContext,
    DialogPositioner,
    DialogRoot,
    DialogTitle,
    DialogTrigger,
} from '@ark-ui/vue/dialog'
import Button from './button.vue'
import Tabs from './tabs.vue'
import Steps from './steps.vue'

defineProps<{
    label: string
    title: string
    tabs?: { key: string; title: string }[]
    steps?: { key: string; title: string }[]
}>()
</script>

<template>
    <DialogRoot>
        <DialogTrigger asChild>
            <Button>{{ label }}</Button>
        </DialogTrigger>

        <Teleport to="body">
            <DialogContext v-slot="dialog">
                <Transition name="fade">
                    <DialogBackdrop v-if="dialog.open" />
                </Transition>

                <DialogPositioner>
                    <Transition name="slide-in">
                        <DialogContent v-if="dialog.open">
                            <div data-part="drawer-header">
                                <DialogTitle>{{ title }}</DialogTitle>
                                <DialogCloseTrigger>Close</DialogCloseTrigger>
                            </div>

                            <div data-part="drawer-content">
                                <Tabs v-if="tabs" :tabs>
                                    <template v-for="tab in tabs" :key="tab.key" #[tab.key]>
                                        <slot :name="tab.key" />
                                    </template>
                                </Tabs>

                                <Steps v-else-if="steps" :steps>
                                    <template v-for="step in steps" :key="step.key" #[step.key]>
                                        <slot :name="step.key" />
                                    </template>
                                </Steps>

                                <slot v-else />
                            </div>
                        </DialogContent>
                    </Transition>
                </DialogPositioner>
            </DialogContext>
        </Teleport>
    </DialogRoot>
</template>

<style lang="scss">
[data-scope='dialog'][data-part='backdrop'] {
    position: fixed;
    inset: 0;
    background: var(--background-overlay);
    z-index: 1;
}

[data-scope='dialog'][data-part='positioner'] {
    position: fixed;
    top: 0;
    right: 0;
    height: 100vh;
    max-width: 800px;
    width: 100%;
    z-index: 2;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    pointer-events: none;

    [data-part='content'] {
        height: 100%;
        width: 100%;
        flex-direction: column;
        background: var(--background-primary);

        [data-part='drawer-header'] {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 24px;

            [data-part='title'] {
                margin: 0;
                font-size: 1.25rem;
                font-weight: 700;
            }
        }

        &[data-state='open'] {
            display: flex;
        }
    }
}

.fade-enter-active,
.fade-leave-active {
    transition: opacity 0.3s cubic-bezier(0.83, 0, 0.17, 1);
}

.fade-enter-from,
.fade-leave-to {
    opacity: 0;
}

.fade-enter-to,
.fade-leave-from {
    opacity: 1;
}

.slide-in-enter-active,
.slide-in-leave-active {
    transition: transform 0.3s cubic-bezier(0.83, 0, 0.17, 1);
}

.slide-in-enter-from,
.slide-in-leave-to {
    transform: translateX(100%);
}

.slide-in-enter-to,
.slide-in-leave-from {
    transform: translateX(0);
}
</style>

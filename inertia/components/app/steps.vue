<script lang="ts" setup>
import { ref } from 'vue'
import {
    useSteps,
    StepsCompletedContent,
    StepsContent,
    StepsIndicator,
    StepsItem,
    StepsList,
    StepsNextTrigger,
    StepsPrevTrigger,
    StepsTrigger,
    StepsRoot,
} from '@ark-ui/vue/steps'
import Button from './button.vue'

const { steps } = defineProps<{
    steps: { key: string; title: string }[]
}>()

const updateIndicatorWidth = (currentStep: number) => {
    console.log('Step changed to:', currentStep)
    indicatorWidth.value = `${120 + currentStep * 60}px`
}

// const handleEmit = (event: string, ...args: any[]) => {
//     if (event === 'stepChange') {
//         updateIndicatorWidth(args[0].step)
//     }
// }

const indicatorWidth = ref('120px')
// const stepper = useSteps({ count: steps.length }, handleEmit)
</script>

<template>
    <StepsRoot :count="steps.length" @step-change="(details) => updateIndicatorWidth(details.step)">
        <StepsList>
            <StepsItem v-for="(step, index) in steps" :key="step.key" :index="index">
                <StepsTrigger>
                    <StepsIndicator>{{ index + 1 }}.</StepsIndicator>
                    <span>{{ step.title }}</span>
                </StepsTrigger>
            </StepsItem>
            <div :style="{ width: indicatorWidth }" data-part="indicator"></div>
        </StepsList>

        <StepsContent v-for="(step, index) in steps" :key="step.key" :index="index">
            <slot :name="step.key" />
        </StepsContent>

        <StepsCompletedContent>
            Steps Complete - Thank you for filling out the form!
        </StepsCompletedContent>

        <div>
            <StepsPrevTrigger asChild>
                <Button>Back</Button>
            </StepsPrevTrigger>
            <StepsNextTrigger asChild>
                <Button>Next</Button>
            </StepsNextTrigger>
        </div>
    </StepsRoot>
</template>

<style lang="scss" scoped>
[data-scope='steps'][data-part='root'] {
    [data-part='list'] {
        position: relative;
        display: flex;
        align-items: center;
        gap: 40px;
        padding: 0 24px;
        border-bottom: 1px solid var(--border-secondary);

        [data-part='trigger'] {
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 12px 0;
            color: var(--text-tertiary);
            font-size: 0.875rem;
            font-weight: 700;
            border: unset;
            background: unset;
            transition: color 0.2s ease-in-out;

            &[data-complete] {
                color: var(--text-success-primary);
            }

            &[data-current] {
                color: var(--text-primary);
            }
        }

        [data-part='indicator'] {
            position: absolute;
            height: 1px;
            left: 24px;
            bottom: -1px;
            background: var(--border-brand-primary);
        }
    }

    [data-part='content'] {
        padding: 24px;
    }
}
</style>

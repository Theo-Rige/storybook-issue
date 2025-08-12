<script lang="ts" setup>
const { variant = 'primary' } = defineProps<{
  variant?: 'primary' | 'secondary'
}>()
</script>

<template>
  <button :class="['button', `button--${variant}`]" type="button"><slot /></button>
</template>

<style lang="scss" scoped>
.button {
  cursor: pointer;
  font-weight: 600;
  border-radius: var(--radius);
  transition: background-color 0.3s ease;

  &--primary {
    padding: 12px 16px;
    color: var(--text-solid-primary);
    border: none;
    background-color: var(--background-brand-solid);

    &:hover {
      background-color: var(--background-brand-solid_hover);
    }
  }

  &--secondary {
    padding: 11px 15px;
    color: var(--text-secondary);
    border: 1px solid var(--border-primary);
    background-color: transparent;

    &:hover {
      background-color: var(--background-secondary);
    }
  }
}
</style>

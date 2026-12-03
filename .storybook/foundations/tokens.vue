<script lang="ts" setup>
import tokens from "../../tokens.json";

const colors = tokens.color.tokens;
interface TypeStyle {
  name: string;
  sample?: string;
}

const styles = tokens.type.groups.flatMap((group): TypeStyle[] => group.styles);
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 40px; max-width: 880px">
    <section>
      <div class="ink-label" style="margin-bottom: 16px">Colour</div>
      <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px">
        <div v-for="color in colors" :key="color.name" style="display: flex; flex-direction: column; gap: 6px">
          <span
            :style="{
              background: `var(--${color.name})`,
              boxShadow: 'inset 0 0 0 1px var(--line)',
              borderRadius: 'var(--radius-lg)',
              height: '56px',
            }"
          />
          <span class="ink-text-meta">{{ color.name }}</span>
        </div>
      </div>
    </section>
    <section>
      <div class="ink-label" style="margin-bottom: 16px">Type</div>
      <div style="display: flex; flex-direction: column; gap: 14px">
        <div v-for="style in styles" :key="style.name" style="display: flex; align-items: baseline; gap: 24px">
          <span class="ink-text-meta" style="width: 120px; flex: none; color: var(--ink-tertiary)">
            {{ style.name }}
          </span>
          <span :class="style.name === 'label' ? 'ink-label' : `ink-text-${style.name}`">
            {{ style.sample ?? "Nova is planning rate limiting" }}
          </span>
        </div>
      </div>
    </section>
  </div>
</template>

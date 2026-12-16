<script lang="ts" setup>
import Icon from "./icon.vue";

const {
  back = false,
  current,
  label = "Steps",
  steps,
} = defineProps<{
  back?: boolean;
  current: number;
  label?: string;
  steps: string[];
}>();

const emit = defineEmits<{ select: [index: number] }>();

const placeOf = (index: number): "done" | "later" | "now" => {
  if (index === current) return "now";
  return index < current ? "done" : "later";
};

const canGoBack = (index: number): boolean => back && index < current;

const onClick = (index: number): void => {
  if (canGoBack(index)) emit("select", index);
};
</script>

<template>
  <ol :aria-label="label" class="ink-steps">
    <li
      v-for="(step, index) in steps"
      :key="step"
      :aria-current="index === current ? 'step' : undefined"
      :data-at="placeOf(index)"
      class="ink-steps__step"
    >
      <component
        :is="canGoBack(index) ? 'button' : 'span'"
        :type="canGoBack(index) ? 'button' : undefined"
        class="ink-steps__label"
        @click="onClick(index)"
      >
        <span class="ink-steps__n">
          <Icon v-if="index < current" :size="12" name="check" />
          <template v-else>{{ index + 1 }}</template>
        </span>
        {{ step }}
      </component>
    </li>
  </ol>
</template>

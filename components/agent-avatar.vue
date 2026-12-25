<script lang="ts" setup>
import "../utils/ink-avatar.js";

import type { Agent } from "../utils/agent";

const {
  activity,
  animated = true,
  asleep = false,
  color,
  eyes,
  follow,
  mono = false,
  name,
  rank = "member",
  shape,
  size = 32,
  state = "idle",
  wear,
} = defineProps<{
  activity?: string;
  animated?: boolean;
  asleep?: boolean;
  color?: Agent.Color;
  eyes?: Agent.Eyes;
  follow?: string;
  mono?: boolean;
  name?: string;
  rank?: Agent.Rank;
  shape?: Agent.Shape;
  size?: number;
  state?: Agent.State;
  /** What a lead wears: an object of Ink's by its name, or a drawing as its markup. */
  wear?: string;
}>();
</script>

<template>
  <!-- A dynamic tag, so Vue draws it as a plain element and no app has to register a custom one. -->
  <component
    :is="'ink-avatar'"
    :activity.attr="activity"
    :animated.attr="animated ? undefined : 'false'"
    :asleep.attr="asleep ? '' : undefined"
    :color.attr="color"
    :eyes.attr="eyes"
    :follow.attr="follow"
    :mono.attr="mono ? '' : undefined"
    :name.attr="name"
    :rank.attr="rank"
    :shape.attr="shape"
    :size.attr="size"
    :state.attr="state"
    :wear.attr="wear"
  />
</template>

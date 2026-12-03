<script lang="ts" setup>
import OrgNode, { type OrgAgent } from "./org-node.vue";

export interface OrgDomain {
  lead?: OrgAgent;
  members?: OrgAgent[];
  name: string;
}

const {
  chief = { name: "Chief of Staff" },
  current,
  domains = [],
  label = "Team",
} = defineProps<{
  chief?: OrgAgent;
  current?: string;
  domains?: OrgDomain[];
  label?: string;
}>();

const emit = defineEmits<{ select: [name: string] }>();
</script>

<template>
  <div :aria-label="label" class="ink-org" role="group">
    <div class="ink-org__inner">
      <div class="ink-org__chief">
        <OrgNode :agent="chief" :current="current" :size="48" rank="chief" @select="emit('select', $event)" />
      </div>
      <div v-if="domains.length" class="ink-org__domains">
        <section v-for="domain in domains" :key="domain.name" :aria-label="domain.name" class="ink-org__domain">
          <div class="ink-org__label">{{ domain.name }}</div>
          <OrgNode
            v-if="domain.lead"
            :agent="domain.lead"
            :current="current"
            :size="32"
            rank="lead"
            tag="lead"
            @select="emit('select', $event)"
          />
          <div v-if="domain.members?.length" class="ink-org__members">
            <OrgNode
              v-for="member in domain.members"
              :key="member.name"
              :agent="member"
              :current="current"
              :size="24"
              rank="member"
              @select="emit('select', $event)"
            />
          </div>
        </section>
      </div>
    </div>
  </div>
</template>

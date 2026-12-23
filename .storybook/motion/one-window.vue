<script lang="ts" setup>
import { computed, onBeforeUnmount, onMounted, ref, useTemplateRef } from "vue";

import { Agent, AgentAvatar, BoardCard, Composer, IconButton, MenuItem, Space, StatusLine } from "../../index";

import { COLUMNS, PROJECTS } from "./work";

const projectId = ref<string>();
const ticketId = ref<string>();
const isAsking = ref(false);
const frame = useTemplateRef<HTMLElement>("frame");

const project = computed(() => PROJECTS.find(({ id }) => id === projectId.value));
const ticket = computed(() => project.value?.tickets.find(({ id }) => id === ticketId.value));
const hearer = computed<Agent>(() => {
  if (isAsking.value || !ticket.value) return { name: "Chief of Staff", rank: "chief" };
  return ticket.value.agent;
});

const openProject = (id?: string): Promise<void> =>
  Space.move(() => {
    projectId.value = id;
  });
const openTicket = (id?: string): Promise<void> =>
  Space.move(() => {
    ticketId.value = id;
  });

const ask = (isOpen: boolean): void => {
  isAsking.value = isOpen;
  frame.value?.querySelector("textarea")?.focus();
};
const back = (): void => {
  if (isAsking.value) ask(false);
  else if (ticketId.value) void openTicket();
  else if (projectId.value) void openProject();
};
const goTo = (id: string): void => {
  ask(false);
  void Space.move(() => {
    ticketId.value = undefined;
    projectId.value = id;
  });
};

const onKey = (event: KeyboardEvent): void => {
  if (event.key === "Escape") return back();
  if (event.key !== "k" || !(event.metaKey || event.ctrlKey)) return;
  event.preventDefault();
  ask(!isAsking.value);
};
onMounted(() => addEventListener("keydown", onKey));
onBeforeUnmount(() => removeEventListener("keydown", onKey));
</script>

<template>
  <div ref="frame" class="frame">
    <main v-if="!project" class="projects">
      <section
        v-for="{ about, id, leads, name } in PROJECTS"
        :key="id"
        :data-space="`project:${id}`"
        class="project"
        role="button"
        tabindex="0"
        @click="openProject(id)"
        @keydown.enter="openProject(id)"
      >
        <span :data-space="`project:${id}:name`" class="name" data-space-move="carry">{{ name }}</span>
        <span class="faces">
          <AgentAvatar
            v-for="lead in leads"
            :key="lead.name"
            v-bind="Agent.face(lead)"
            :data-space="`agent:${lead.name}`"
            :size="28"
            data-space-move="carry"
          />
        </span>
        <span class="quiet">{{ about }}</span>
      </section>
    </main>

    <main v-else :data-space="`project:${project.id}`" class="page">
      <header class="head">
        <IconButton icon="chevronLeft" label="Back" @click="back" />
        <span :data-space="`project:${project.id}:name`" class="title" data-space-move="carry">{{ project.name }}</span>
        <span class="faces">
          <AgentAvatar
            v-for="lead in project.leads"
            :key="lead.name"
            v-bind="Agent.face(lead)"
            :data-space="`agent:${lead.name}`"
            :size="20"
            data-space-move="carry"
          />
        </span>
      </header>

      <div v-if="!ticket" class="board">
        <div v-for="column in COLUMNS" :key="column" class="column">
          <span :data-space="`column:${column}`" class="quiet">{{ column }}</span>
          <template v-for="item in project.tickets" :key="item.id">
            <BoardCard
              v-if="item.column === column"
              :agents="[item.agent]"
              :space="`ticket:${item.id}`"
              :team="item.team"
              :title="item.title"
              class="card"
              @click="openTicket(item.id)"
              @keydown.enter="openTicket(item.id)"
            />
          </template>
        </div>
      </div>

      <article v-else :data-space="`ticket:${ticket.id}`" class="sheet">
        <header class="sheet-head">
          <h1 class="sheet-title">
            <span :data-space="`ticket:${ticket.id}:title`" data-space-move="carry">{{ ticket.title }}</span>
          </h1>
          <IconButton icon="x" label="Close" @click="back" />
        </header>
        <div class="faces">
          <AgentAvatar
            v-bind="Agent.face(ticket.agent)"
            :data-space="`ticket:${ticket.id}:${ticket.agent.name}`"
            :size="32"
            data-space-move="carry"
          />
          <span>{{ ticket.agent.name }}</span>
          <span class="quiet">{{ ticket.team }}</span>
        </div>
        <p class="about">{{ ticket.about }}</p>
        <StatusLine v-if="ticket.doing" :agent="ticket.agent" time="now">{{ ticket.doing }}</StatusLine>
      </article>
    </main>

    <footer class="foot">
      <Composer
        :label="`Message ${hearer.name}`"
        :placeholder="`Ask ${hearer.name}`"
        :tray-open="isAsking"
        data-space="prompt"
      >
        <template #start><AgentAvatar v-bind="Agent.face(hearer)" :key="hearer.name" :size="24" /></template>
        <template #tray>
          <div class="commands" role="menu">
            <MenuItem
              v-for="{ id, name } in PROJECTS"
              :key="id"
              :current="id === projectId"
              icon="appWindow"
              @click="goTo(id)"
            >
              Go to {{ name }}
            </MenuItem>
          </div>
        </template>
        <template #end><kbd class="ink-kbd key">⌘K</kbd></template>
      </Composer>
    </footer>
  </div>
</template>

<style scoped>
.frame {
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  height: 100vh;
  min-height: 560px;
  padding: var(--space-3);
  gap: var(--space-3);
  background: var(--canvas);
  color: var(--ink);
  font: 400 14px/20px var(--font-sans);
}
.projects {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-4);
}
.project {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-4);
  width: 300px;
  box-sizing: border-box;
  padding: var(--space-6);
  border-radius: var(--radius-xl);
  background: var(--surface);
  cursor: pointer;
}
.project:hover {
  background: var(--surface-raised);
}
.name,
.sheet-title {
  font-size: 28px;
  line-height: 32px;
  font-weight: 500;
  letter-spacing: -0.02em;
}
.title {
  font-weight: 500;
  letter-spacing: -0.02em;
}
.faces {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}
.quiet {
  color: var(--ink-secondary);
}
.page {
  position: relative;
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  border-radius: var(--radius-lg);
  background: var(--surface);
}
.head {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  height: 48px;
  padding: 0 var(--space-3);
}
.head .faces {
  margin-left: auto;
}
.board {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: repeat(3, 264px);
  justify-content: center;
  gap: var(--space-4);
  padding: var(--space-4);
}
.column {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-2);
}
.sheet {
  flex: 1;
  align-self: center;
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
  width: min(720px, 100% - var(--space-8));
  box-sizing: border-box;
  margin-bottom: var(--space-4);
  padding: var(--space-8);
  border-radius: var(--radius-xl);
  background: var(--surface-raised);
  --ink-fill: var(--surface);
}
.sheet-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
}
.sheet-title,
.about {
  margin: 0;
}
.about {
  max-width: 480px;
}
.foot {
  flex: none;
  display: flex;
  justify-content: center;
}
.commands {
  padding: var(--space-1) 0 var(--space-2);
}
.key {
  align-self: center;
}
</style>

<template>
  <div class="page-shell schedule-page">
    <h2 class="page-heading">Thời khóa biểu Tuần</h2>
    <p class="page-subtitle schedule-week">Tuần: 25/05/2026 - 31/05/2026</p>

    <section class="schedule-timetable" aria-label="Weekly schedule timetable">
      <div class="schedule-header schedule-shift-heading">Ca học / Shift</div>
      <div
        v-for="day in days"
        :key="day"
        class="schedule-header"
      >
        {{ day }}
      </div>

      <template v-for="shift in shifts" :key="shift.name">
        <div class="schedule-shift">
          <strong>{{ shift.name }}</strong>
          <span>{{ shift.time }}</span>
        </div>
        <div
          v-for="day in days"
          :key="`${shift.name}-${day}`"
          class="schedule-cell"
        >
          <article
            v-if="getSession(shift.name, day)"
            class="schedule-session"
            :class="`schedule-session-${getSession(shift.name, day).tone}`"
          >
            <strong>{{ getSession(shift.name, day).className }}</strong>
            <span>{{ getSession(shift.name, day).teacher }}</span>
            <small>{{ getSession(shift.name, day).room }}</small>
          </article>
        </div>
      </template>
    </section>
  </div>
</template>

<script setup>
const days = [
  'Thứ 2 (25/05)',
  'Thứ 3 (26/05)',
  'Thứ 4 (27/05)',
  'Thứ 5 (28/05)',
  'Thứ 6 (29/05)',
  'Thứ 7 / CN'
]

const shifts = [
  { name: 'Shift 1', time: '07:00 - 09:00' },
  { name: 'Shift 2', time: '09:15 - 11:15' }
]

const sessions = [
  {
    shift: 'Shift 1',
    day: 'Thứ 2 (25/05)',
    className: 'Java01',
    teacher: 'teacher01',
    room: 'A101 (2/30)',
    tone: 'purple'
  },
  {
    shift: 'Shift 1',
    day: 'Thứ 4 (27/05)',
    className: 'Java01',
    teacher: 'teacher01',
    room: 'A101 (2/30)',
    tone: 'purple'
  },
  {
    shift: 'Shift 2',
    day: 'Thứ 6 (29/05)',
    className: 'DB01',
    teacher: 'teacher02',
    room: 'B201 (1/40)',
    tone: 'amber'
  }
]

function getSession(shift, day) {
  return sessions.find((session) => session.shift === shift && session.day === day)
}
</script>

<style scoped>
.schedule-page {
  color: var(--text);
}

.schedule-timetable {
  display: grid;
  grid-template-columns: 130px repeat(6, minmax(125px, 1fr));
  min-width: 900px;
  min-height: 520px;
  margin-top: 24px;
  overflow: hidden;
  background: var(--panel);
  border: 1px solid var(--border);
  border-radius: 14px;
  box-shadow: var(--shadow);
}

.schedule-header {
  height: 42px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 12px;
  background: var(--panel);
  border-right: 1px solid rgba(55, 65, 81, 0.45);
  border-bottom: 1px solid var(--border);
  color: var(--muted);
  font-family: "Segoe UI", Arial, sans-serif;
  font-size: 11px;
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: 0;
  text-transform: uppercase;
  white-space: nowrap;
}

.schedule-header:last-of-type {
  border-right: 0;
}

.schedule-shift-heading {
  justify-content: flex-start;
  padding-left: 22px;
  font-weight: 700;
}

.schedule-shift {
  min-height: 214px;
  padding: 28px 18px;
  border-right: 1px solid rgba(55, 65, 81, 0.45);
  border-bottom: 1px solid var(--border);
}

.schedule-shift strong {
  display: block;
  font-size: 14px;
  font-weight: 900;
}

.schedule-shift span {
  display: block;
  margin-top: 8px;
  color: var(--muted);
  font-size: 11px;
  font-weight: 700;
}

.schedule-cell {
  min-height: 214px;
  padding: 14px 12px;
  border-right: 1px solid rgba(55, 65, 81, 0.32);
  border-bottom: 1px solid var(--border);
}

.schedule-cell:nth-child(7n) {
  border-right: 0;
}

.schedule-session {
  width: min(118px, 100%);
  min-height: 122px;
  padding: 18px 12px;
  border: 2px solid;
  border-radius: 8px;
}

.schedule-session strong,
.schedule-session span,
.schedule-session small {
  display: block;
}

.schedule-session strong {
  font-size: 13px;
  font-weight: 900;
}

.schedule-session span {
  margin-top: 14px;
  color: var(--text);
  font-size: 11px;
  font-weight: 900;
}

.schedule-session small {
  margin-top: 12px;
  color: var(--muted);
  font-size: 10px;
  font-weight: 700;
}

.schedule-session-purple {
  background: rgba(124, 58, 237, 0.12);
  border-color: #6d5bd0;
  color: #6d5bd0;
}

.schedule-session-amber {
  background: rgba(245, 158, 11, 0.13);
  border-color: #d97706;
  color: #d97706;
}

@media (max-width: 980px) {
  .schedule-page {
    overflow-x: auto;
  }
}
</style>

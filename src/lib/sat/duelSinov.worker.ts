// DEV only. Two local tabs share a sample game without accounts, storage or a connection.
type Action = { p_action: string; p_code?: string; p_choice?: string; p_index?: number };
type Game = {
  code: string;
  ready: boolean[];
  players: number;
  answers: string[][];
  until: number;
  started: boolean;
};
const rooms = new Map<string, Game>();
const questions = [
  { stem: 'Which value of x balances 3x + 4 = 19?', choices: [3, 4, 5, 6], answer: 'C' },
  {
    stem: 'A rectangle is 7 units wide and 3 units tall. What is its area in square units?',
    choices: [10, 21, 20, 42],
    answer: 'B',
  },
  { stem: 'What is 15% of 80?', choices: [15, 6, 10, 12], answer: 'D' },
];
const answerKeys = 'ABCD';
function connect(event: MessageEvent) {
  const port = event.ports[0];
  let player = 0,
    room: Game | undefined;
  port.onmessage = ({ data: a }: { data: Action }) => {
    const reply = (data: object) => port.postMessage({ data });
    const error = () => port.postMessage({ error: { message: 'room' } });
    const now = Date.now();
    for (const [key, g] of rooms) if (g.until + 60000 < now) rooms.delete(key);
    if (a.p_action === 'create') {
      const code = crypto.randomUUID().replaceAll('-', '').slice(0, 10).toUpperCase();
      room = { code, ready: [false, false], players: 1, answers: [[], []], until: now + 600000, started: false };
      rooms.set(code, room);
      player = 0;
    }
    if (a.p_action === 'join') {
      const other = rooms.get(a.p_code ?? '');
      if (!other || other.players !== 1 || other.until <= now || other === room) return error();
      room = other;
      player = 1;
      room.players = 2;
    }
    if (!room) return reply({ phase: 'home' });
    if (!rooms.has(room.code)) {
      room = undefined;
      return error();
    }
    if (a.p_action === 'leave' && !room.started) {
      rooms.delete(room.code);
      room = undefined;
      return reply({ phase: 'home' });
    }
    if (a.p_action === 'ready' && room.players === 2 && !room.started && now < room.until) {
      room.ready[player] = true;
      if (room.ready.every(Boolean)) {
        room.started = true;
        room.until = now + 180000;
      }
    }
    const own = room.answers[player],
      rival = room.answers[1 - player];
    if (
      a.p_action === 'answer' &&
      room.started &&
      own.length < 3 &&
      a.p_index === own.length &&
      a.p_choice &&
      now < room.until
    )
      own.push(a.p_choice);
    const done = now >= room.until || own.length + rival.length === 6;
    const phase = room.started ? (done ? 'done' : 'playing') : done ? 'expired' : 'waiting';
    const points = (answers: string[]) => answers.filter((v, i) => v === questions[i].answer).length;
    const q = questions[own.length];
    reply({
      phase,
      code: room.code,
      paired: room.players === 2,
      ready: room.ready[player],
      count: own.length,
      opponent: rival.length,
      left: Math.max(0, Math.ceil((room.until - now) / 1000)),
      points: done ? points(own) : null,
      other: done ? points(rival) : null,
      question:
        phase === 'playing' && q
          ? {
              id: String(own.length),
              section: 'math',
              format: 'mcq',
              stem: q.stem,
              options: q.choices.map((v, i) => ({ key: answerKeys[i], text: String(v) })),
            }
          : null,
    });
  };
}
self.addEventListener('connect', connect as EventListener);

import { speaking } from '../ielts-speaking/handler.ts';
import type { BahoBogliqlik } from '../ielts-writing-baho/handler.ts';

function run(consent: boolean, broken = false) {
  const calls: string[] = [];
  const deps: BahoBogliqlik = {
    originlar: [],
    yetishmaydi: [],
    aiYopiq: false,
    foydalanuvchi: async () => 'test',
    jurnal: () => {},
    rpc: async (name, args) => {
      calls.push(name);
      if (name === 'speaking_finish' && args.p_ok === broken) throw Error('Wrong settlement');
      return { data: name === 'speaking_begin' ? { id: 1, model: 'test' } : true, error: null };
    },
    ai: async (req) => {
      calls.push(req.messages[0].content.includes('@example.org') ? 'leaked' : 'clean');
      return {
        ok: true,
        matn: broken ? '?' : JSON.stringify({ feedback: 'Clear example.', question: 'What changed?' }),
        inputTokens: 20,
        outputTokens: 10,
        stopReason: null,
      };
    },
  };
  const req = new Request('http://localhost/', {
    method: 'POST',
    headers: { authorization: 'Bearer fixture' },
    body: JSON.stringify({ consent, question: 'Why?', answer: 'I asked someone@example.org about my project.' }),
  });
  return speaking(req, deps).then((r) => ({ status: r.status, calls: calls.join(',') }));
}
Deno.test('No consent, no provider call', async () => {
  const r = await run(false);
  if (r.status !== 400 || r.calls) throw Error('Missing consent');
});
Deno.test('Redact identifiers and settle success and malformed responses', async () => {
  for (const broken of [true, false]) {
    const r = await run(true, broken);
    if (r.status !== (broken ? 502 : 200) || r.calls !== 'speaking_begin,clean,speaking_finish')
      throw Error('Unexpected provider flow');
  }
});

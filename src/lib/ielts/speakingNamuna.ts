// Local preview only. No provider request or stored answer.
export function namuna(question: string, answer: string) {
  const hasReason = /\b(because|since|so that)\b/i.test(answer);
  const hasExample = /\b(for example|for instance|last week|yesterday)\b/i.test(answer);
  const next = !hasReason
    ? ['Add a reason using “because” and explain its effect.', 'Why did you choose that approach?']
    : !hasExample
      ? ['Build on your reason with one specific example.', 'Can you describe a time when this worked for you?']
      : ['Try comparing your routine before and after the change.', 'How has this changed the way you study now?'];
  return {
    feedback: 'Sample suggestion · ' + next[0],
    question: question === next[1] ? 'How might another student approach this differently?' : next[1],
  };
}

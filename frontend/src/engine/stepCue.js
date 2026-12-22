// Use only observed events. A change belongs to the snapshot, not necessarily the highlighted line.
export function stepCue(frame, panels = []) {
  if (frame.eventType === 'exception') return frame.description || 'Execution raised an exception.';
  if (frame.unwinding) return 'Leaving this call after an exception.';
  if (frame.eventType === 'return') return 'Return from this call to its caller.';
  if (frame.eventType === 'function_call') return 'Enter a function and inspect its arguments on the stack.';
  const swap = panels.find(p => p.data?.swapped?.length === 2);
  if (swap) {
    const [a, b] = swap.data.swapped;
    return (swap.data.name || swap.title) + ' swapped positions ' + a + ' and ' + b + '.';
  }
  const changes = [];
  for (const [key, info] of Object.entries(frame.variables || {})) {
    if (!info?.changedThisFrame) continue;
    const v = info.value;
    changes.push(key + (typeof v === 'object' ? '' : ' = ' + String(v).slice(0, 32)));
    if (changes.length === 3) break;
  }
  if (changes.length) return 'Changed in this snapshot: ' + changes.join(', ');
  if (frame.eventType === 'loop_start') return 'Check the loop condition before the next iteration.';
  if (['branch', 'comparison'].includes(frame.eventType)) return 'Follow the condition to see which path runs next.';
  return frame.description || 'Follow the highlighted line and watch the variables.';
}

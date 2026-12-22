import { ARRAY_EXAMPLES } from './arrays.js';
import { STRUCTURE_EXAMPLES } from './structures.js';
import { GRAPH_EXAMPLES } from './graphs.js';
import { DP_EXAMPLES } from './dp.js';
import { HARD_EXAMPLES } from './hard.js';
import { JAVASCRIPT_VARIANTS } from './variants/javascript.js';
import { CPP_VARIANTS } from './variants/cpp.js';
import { JAVA_VARIANTS } from './variants/java.js';

/**
 * The example library: each entry has one program per language it is available in
 *   { id, title, category, blurb, expects: [lens ids], python?: {code, args?}, javascript?, java?, cpp? }
 * `args` (when present) are the Function Arguments; without them the program runs as a script.
 */
const searchArgs = { nums: [7, 2, 9, 2, 5], target: 2 };
const linearSearch = {
  id: 'linear-search', title: 'Linear search', category: 'Searching', expects: ['array'],
  blurb: 'Watch i stop at the first match. Try target 8 to scan all n values. O(n) time, O(1) space.',
  python: { args: searchArgs, code: `def search(nums, target):
    for i in range(len(nums)):
        if nums[i] == target:
            return i
    return -1
` },
  javascript: { args: searchArgs, code: `function search(nums, target) {
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] === target) return i;
  }
  return -1;
}
` },
  java: { args: searchArgs, code: `class Solution {
    public int search(int[] nums, int target) {
        for (int i = 0; i < nums.length; i++) {
            if (nums[i] == target) return i;
        }
        return -1;
    }
}
` },
  cpp: { args: searchArgs, code: `class Solution {
public:
    int search(vector<int>& nums, int target) {
        for (int i = 0; i < nums.size(); i++) {
            if (nums[i] == target) return i;
        }
        return -1;
    }
};
` },
};

const BASE = [linearSearch, ...ARRAY_EXAMPLES, ...STRUCTURE_EXAMPLES, ...GRAPH_EXAMPLES, ...DP_EXAMPLES, ...HARD_EXAMPLES];

/** Per-language variants live in variants/*.js and are attached to the example with the same id. */
const VARIANTS = { javascript: JAVASCRIPT_VARIANTS, cpp: CPP_VARIANTS, java: JAVA_VARIANTS };
export const EXAMPLES = BASE.map((e) => {
  const extra = {};
  for (const [language, table] of Object.entries(VARIANTS)) if (!e[language] && table[e.id]) extra[language] = table[e.id];
  return Object.keys(extra).length ? { ...e, ...extra } : e;
});

export const CATEGORIES = [...new Set(EXAMPLES.map((e) => e.category))];

export const LANGUAGES = ['python', 'javascript', 'java', 'cpp'];

export function examplesFor(language) {
  return EXAMPLES.filter((e) => e[language]);
}

/** Function Arguments rows for the editor: [{key, val}] with val as JSON text. */
export function inputsFor(example, language) {
  const args = example[language]?.args || {};
  return Object.entries(args).map(([key, value]) => ({ key, val: JSON.stringify(value) }));
}

export function exampleById(id) {
  return EXAMPLES.find((e) => e.id === id) || null;
}

const basics = new Set([
  'linear-search', 'bubble-sort', 'insertion-selection', 'binary-search', 'two-sum',
  'prefix-sums', 'two-pointers', 'valid-parentheses', 'reverse-linked-list',
  'fibonacci-naive', 'inorder-iterative', 'level-order', 'bit-manipulation',
]);
const advanced = new Set([
  'kmp', 'lru-cache', 'segment-tree', 'fenwick-tree', 'avl-insert', 'lru-linked',
  'kruskal', 'prim', 'floyd-warshall', 'bellman-ford', 'sudoku-4x4', 'n-queens',
]);
export const LEVELS = ['Basics', 'Intermediate', 'Advanced'];

export function levelFor(example) {
  if (basics.has(example.id)) return 'Basics';
  if (advanced.has(example.id) || example.category.startsWith('Hard ')) return 'Advanced';
  return 'Intermediate';
}

export function filterExamples(query, level, language) {
  const words = query.toLowerCase().split(/[\s-]+/).filter(Boolean);
  return EXAMPLES.filter((e) => {
    if ((level && levelFor(e) !== level) || (language && !e[language])) return false;
    const text = [e.id, e.title, e.category, e.blurb, ...e.expects || []].join(' ').toLowerCase();
    return words.every((word) => text.includes(word));
  });
}

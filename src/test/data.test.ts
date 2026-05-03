import { describe, it, expect } from 'vitest';
import { timelineEvents } from '../data/timeline';
import { mythsFacts } from '../data/myths';
import { checklistItems } from '../data/checklist';
import { quizQuestions } from '../data/quiz';
import { civicStats } from '../data/stats';

describe('Timeline Data', () => {
  it('has events', () => {
    expect(timelineEvents.length).toBeGreaterThan(0);
  });

  it('each event has required fields', () => {
    for (const event of timelineEvents) {
      expect(event).toHaveProperty('id');
      expect(event).toHaveProperty('title');
      expect(event).toHaveProperty('description');
      expect(event).toHaveProperty('date');
      expect(event).toHaveProperty('phase');
      expect(event).toHaveProperty('icon');
      expect(event).toHaveProperty('detail');
    }
  });

  it('phases are valid', () => {
    const validPhases = ['pre-election', 'campaign', 'voting', 'results'];
    for (const event of timelineEvents) {
      expect(validPhases).toContain(event.phase);
    }
  });
});

describe('Myths Data', () => {
  it('has myths', () => {
    expect(mythsFacts.length).toBeGreaterThan(0);
  });

  it('each myth has required fields', () => {
    for (const item of mythsFacts) {
      expect(item).toHaveProperty('id');
      expect(item).toHaveProperty('myth');
      expect(item).toHaveProperty('fact');
      expect(item).toHaveProperty('category');
      expect(item).toHaveProperty('source');
    }
  });
});

describe('Checklist Data', () => {
  it('has items', () => {
    expect(checklistItems.length).toBeGreaterThan(0);
  });

  it('categories are valid', () => {
    const validCategories = ['registration', 'documents', 'knowledge', 'logistics'];
    for (const item of checklistItems) {
      expect(validCategories).toContain(item.category);
    }
  });

  it('priorities are valid', () => {
    const validPriorities = ['high', 'medium', 'low'];
    for (const item of checklistItems) {
      expect(validPriorities).toContain(item.priority);
    }
  });
});

describe('Quiz Data', () => {
  it('has questions', () => {
    expect(quizQuestions.length).toBeGreaterThan(0);
  });

  it('each question has 4 options', () => {
    for (const q of quizQuestions) {
      expect(q.options).toHaveLength(4);
    }
  });

  it('correctIndex is within bounds', () => {
    for (const q of quizQuestions) {
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThan(q.options.length);
    }
  });
});

describe('Stats Data', () => {
  it('has stats', () => {
    expect(civicStats.length).toBeGreaterThan(0);
  });

  it('each stat has required fields', () => {
    for (const stat of civicStats) {
      expect(stat).toHaveProperty('id');
      expect(stat).toHaveProperty('label');
      expect(stat).toHaveProperty('value');
      expect(stat).toHaveProperty('suffix');
      expect(stat).toHaveProperty('description');
    }
  });
});

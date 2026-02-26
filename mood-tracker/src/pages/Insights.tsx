import { memo, useMemo } from 'react';
import { useMoodStore } from '../hooks/useMoodStore';
import styles from './Insights.module.css';

const TIPS = [
  'Short walks can improve mood and reduce anxiety. Try 10 minutes when you feel low.',
  'Sleep and mood are closely linked. Aim for 7–9 hours and a consistent bedtime.',
  'Noting three small good things each day can shift focus toward the positive.',
  'Breathing exercises (e.g. 4-7-8) can help lower anxiety in the moment.',
  'Staying connected with people you trust supports long-term mental health.',
];

const InsightItem = memo(function InsightItem({
  type,
  text,
}: {
  type: string;
  text: string;
}) {
  return (
    <li className={styles.item} data-type={type}>
      <span className={styles.badge}>{type}</span>
      <p className={styles.text}>{text}</p>
    </li>
  );
});

export const Insights = memo(function Insights() {
  const { entries } = useMoodStore();

  const insights = useMemo(() => {
    const result: { type: string; text: string }[] = [];
    const recent = entries.slice(0, 14);
    if (recent.length === 0) {
      result.push({
        type: 'tip',
        text: 'Log a few mood check-ins to get personalized AI-style insights and patterns here.',
      });
      return result;
    }

    const avgMood = recent.reduce((s, e) => s + e.mood, 0) / recent.length;
    const avgSleep = recent.reduce((s, e) => s + e.sleepHours, 0) / recent.length;
    const avgAnxiety = recent.reduce((s, e) => s + e.anxiety, 0) / recent.length;

    if (avgMood <= 2.5) {
      result.push({
        type: 'encouragement',
        text: "Your recent mood has been on the lower side. Be gentle with yourself. Small steps and consistent check-ins help; consider reaching out to someone you trust or a professional if you need support.",
      });
    } else if (avgMood >= 4) {
      result.push({
        type: 'encouragement',
        text: "Your recent mood looks positive. Keep doing what supports you and consider noting what helped so you can return to it on harder days.",
      });
    }

    if (avgSleep < 6) {
      result.push({
        type: 'pattern',
        text: `Your average sleep (${avgSleep.toFixed(1)}h) is below the 7–9h range. Poor sleep often affects mood and anxiety. Try a wind-down routine or limiting screens before bed.`,
      });
    }

    if (avgAnxiety >= 6) {
      result.push({
        type: 'pattern',
        text: "Anxiety levels have been higher lately. Grounding techniques, short breaks, and talking it through can help. If it persists, consider speaking with a professional.",
      });
    }

    const tipIndex = recent.length % TIPS.length;
    result.push({ type: 'tip', text: TIPS[tipIndex] });

    return result;
  }, [entries]);

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>AI-style insights</h1>
      <p className={styles.subtitle}>
        Pattern-based insights from your check-ins (expand with real AI API later).
      </p>
      <ul className={styles.list}>
        {insights.map((item, i) => (
          <InsightItem key={i} type={item.type} text={item.text} />
        ))}
      </ul>
    </div>
  );
});

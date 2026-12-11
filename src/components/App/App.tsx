import styles from './App.module.css';
import { useState } from 'react';
import type { Votes, VoteType } from '@/types/votes';
import { CafeInfo } from '@/components/CafeInfo/CafeInfo';
import { VoteOptions } from '@/components/VoteOptions/VoteOptions';
import { VoteStats } from '@/components/VoteStats/VoteStats';

export function App() {
  const [votes, setVotes] = useState<Votes>({
    good: 0,
    neutral: 0,
    bad: 0,
  });

  const addVote = (type: VoteType) => {
    setVotes((prevVotes) => ({
      ...prevVotes,
      [type]: prevVotes[type] + 1,
    }));
  };

  const resetVotes = () => {
    setVotes({
      good: 0,
      neutral: 0,
      bad: 0,
    });
  };

  return (
    <div className={styles.app}>
      <CafeInfo />
      <VoteOptions onVote={addVote} onReset={resetVotes} canReset={true} />
      <VoteStats votes={votes} totalVotes={0} positiveRate={0} />
    </div>
  );
}

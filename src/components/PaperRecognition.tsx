import { Trophy } from 'lucide-react';

type RankedPaper = {
  daily_paper_url?: string | null;
  daily_paper_rank?: number | null;
  monthly_paper_rank?: number | null;
};

export default function PaperRecognition({ paper }: { paper: RankedPaper }) {
  const rank = paper.monthly_paper_rank ?? paper.daily_paper_rank;
  if (!paper.daily_paper_url || !rank) return null;

  const period = paper.monthly_paper_rank ? 'Month' : 'Day';
  return (
    <a
      href={paper.daily_paper_url}
      target="_blank"
      rel="noreferrer"
      className="mt-3 inline-flex w-fit items-center gap-1.5 text-[13px] text-muted transition-colors duration-300 hover:text-coral dark:text-dmuted dark:hover:text-coral"
    >
      <Trophy size={13} aria-hidden="true" className="shrink-0 text-coral" />
      #{rank} Paper of the {period} on Hugging Face
    </a>
  );
}

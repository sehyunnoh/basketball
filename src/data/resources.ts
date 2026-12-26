export interface Resource {
  id: string
  name: string
  url: string
  /** Where it lives, shown as a small label (e.g. "YouTube Shorts"). */
  kind: string
  /** What it is good for when practising with the kids. */
  description: string
}

/** Outside sites worth bookmarking. Add new entries to the end of the list. */
export const RESOURCES: Resource[] = [
  {
    id: 'jaehyeoniiiii-shorts',
    name: 'jaehyeoniiiii',
    url: 'https://www.youtube.com/@jaehyeoniiiii/shorts',
    kind: 'YouTube Shorts',
    description:
      'Short clips of a wide variety of moves and skills — handy for picking something new to practise with the kids.',
  },
  {
    id: 'thatstough-shorts',
    name: '댓츠터프',
    url: 'https://www.youtube.com/@%EB%8C%93%EC%B8%A0%ED%84%B0%ED%94%84/shorts',
    kind: 'YouTube Shorts',
    description: 'Another shorts channel with basketball clips to pick practice ideas from.',
  },
  {
    id: 'kim-skill-shorts',
    name: 'kim_skill_',
    url: 'https://www.youtube.com/@kim_skill_/shorts',
    kind: 'YouTube Shorts',
    description: 'Skill-focused shorts channel — more clips to borrow moves and drills from.',
  },
  {
    id: 'mr-crossover-cb',
    name: 'mr_crossover_cb',
    url: 'https://www.youtube.com/@mr_crossover_cb',
    kind: 'YouTube',
    description: 'Basketball channel to look through for crossover and ball-handling ideas.',
  },
]

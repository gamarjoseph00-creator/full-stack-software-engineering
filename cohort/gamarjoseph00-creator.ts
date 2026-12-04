export interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "Gamar Joseph",
  location: "Nairobi, Kenya",
  goals: [
    "Build full-stack web applications",
    "Integrate AI APIs into practical software",
    "Create local employment opportunities"
  ],
  githubUrl: "https://github.com/gamarjoseph00-creator"
};

function introduce(member: CohortMember): string {
  const goalSummary = member.goals.join(", ");
  return `Hi, I'm ${member.name} from ${member.location}, and my goals are to ${goalSummary}.`;
}

console.log(introduce(member));

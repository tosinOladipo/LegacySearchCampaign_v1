export type ImageTpe = {
  id: string;
  email: string;
  userRole: string;
  companyId: string;
  userId: string;
};

export type RoleType = {
  id: string;
  email: string;
  userRole: string;
  companyId: string;
  userId: string;
};


export type UserType = {
  firstname: string;
  lastname: string;
  email: string;
  phonenumber: string;
}


export type UserStateType = {
  firstname: string;
  lastname: string;
  email: string;
  phonenumber: string;
}


export type TvType = {
  tvYear: string;
  tvStatus: boolean;
}

export type StoryType = {
  myStory: string;
}


export type QuizType = {
  question: string;
  selectedAnswer: string;
  correctAnswer: string;
}


export type AnswerType = {
  answer : UserType | null
}


export enum years {
  eighties = 20,
  nineties = 15,
  twoThousands = 10,
  twoThousandTens = 5,
};


 type tvPointsType = {
    tvYearPoint: number,
    tvStatusPoint: number
  };


  type storyPointsType = {
    wordCountPoint: number,
    familyMomentsPoint: number,
    nostalgicShowsPoint: number,
    emotionalImpactPoint: number
  }

  export type aiFeebackType = {
  tvPoints: tvPointsType,
  storyPoints: storyPointsType,
  quizPoint: number,
  totalPoints: number,
  feedback: string
}

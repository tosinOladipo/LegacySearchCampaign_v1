export type QuizOptionType = {
  optionA: string;  
  optionB: string;
  optionC: string;
  optionD: string;
};

export type QuizType = {
    questionId: string;
    question : string;
    options: QuizOptionType[];
    answer: string
}


export const questions : QuizType[] = [

    {
        questionId: "1",
        question:"How many kids are in the playing ground?",
        options: [
            {
                optionA: "1",
                optionB: "2",
                optionC: "3",
                optionD: "4"
            }
        ],
        answer: "2"
    },


    {
        questionId: "2",
        question:"What is the name of the mother",
        options: [
            {
                optionA: "ada",
                optionB: "eki",
                optionC: "ayo",
                optionD: "mum",
            }
        ],
        answer: "eki"
    }

]
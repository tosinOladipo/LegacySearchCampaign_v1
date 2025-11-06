type TvPointType = {
  year: string;
  point: number;
};


type TvStatusType = {
    status: boolean;
    point: number
}



export const tvPonits: TvPointType[] = [
    {
        year: '1980s',
        point: 40
    },

     {
        year: '1990s',
        point: 30
    },

     {
        year: '2000s',
        point: 20
    },

     {
        year: '2010s',
        point: 10
    },

]


export const tvStatusPoints: TvStatusType[] = [
    {
        status: true,
        point: 20
    },

     {
        status: false,
        point: 10
    }

]
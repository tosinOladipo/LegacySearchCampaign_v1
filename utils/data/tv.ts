
export type TvEra = {
  tvImg: string;  
  year: string;
  tvType: string;
  tvDesc: string,
  tvBrand: TvModel[]
};


export type TvFormType = {
  tvImage: string;  
  tvYear: string;
  tvStatus: boolean;
  tvVideo: string,
};


export type TvModel = {
    tvModelName: string;
};


export type TvYearType = {
    modelYear: string;
}




const eightys: TvModel[] = [
    {
        tvModelName: 'Goldstar'
    }
]


const ninetys: TvModel[] = [
    {
        tvModelName: 'LG Color TV'
    }
]

const twoThousands: TvModel[] = [
    {
        tvModelName: 'LG Flatron'
    },

    {
        tvModelName: 'LG Ultra Slim'
    },

    {
        tvModelName: 'LG Digital Ready'
    }
]


const twoThousandTens: TvModel[] = [
    {
        tvModelName: 'LG LCD tv'
    },

    {
        tvModelName: 'LG Plasma'
    },

    {
        tvModelName: 'LG HDTV'
    }
]




export const tvs: TvEra[] = [
  
  {
    tvImg: '/tvs/tv01.jpg',
    year: '80s',
    tvType: 'Black and White TV',
    tvDesc: 'Bulky CRT televisions with wood paneling and analog dials',
    tvBrand: eightys
  },

  {
    tvImg: '/tvs/tv02.jpg',
    year: '90s',
    tvType: 'Colored and Remote TV',
    tvDesc: 'CRT Colored with remote controls with pointed antenals',
    tvBrand: ninetys
  },

  {
    tvImg: '/tvs/tv03.jpg',
    year: '2000s',
    tvType: 'Flat Screen Colored TV',
    tvDesc: 'Advanced CRT with remote controls and multiple input options',
    tvBrand: twoThousands
  },

  {
    tvImg: '/tvs/tv04.jpg',
    year: '2010s',
    tvType: 'Flat Panel Transition TV',
    tvDesc: 'First LCD and plasma displays, digital broadcasting',
    tvBrand: twoThousandTens
  },
  
];



export const years: TvYearType[] = [

    {
        modelYear: '1980s'
    },
    {
        modelYear: '1990s'
    },
    {
        modelYear: '2000s'
    },
    {
        modelYear: '2010s'
    }

];





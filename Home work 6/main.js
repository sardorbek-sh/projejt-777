

let school = [
  {
    name: 'Kerme-too',
    year: '2000'     
  },
  {
    name: 'Kerme-too',
    document: true      
  },
  {
    name: 'Kerme-too',
    count_schoolBoy: 40
  }
];


let newSchool = school.map(item => {
  let {
    name = 'unknow',
    year,
    document,
    count_schoolBoy
  } = item;

  return {
    name,
    year: item?.year ?? '0000',
    document: item?.document ?? false,
    count_schoolBoy: item?.count_schoolBoy ?? 0
  };
});

console.log(newSchool);

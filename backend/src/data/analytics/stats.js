function computeStats(offers) {

  if (!offers || offers.length === 0) {
    return {
      totalOffers: 0,
      topSkills: [],
      topLocations: [],
      topCompanies: [],
      contractTypeDistribution: {},
      remoteDistribution: {},
      salaryStats: null,
      experienceDistribution: {},
    };
  }


  const totalOffers = offers.length;


  const skillCount = {};

  for (let i = 0; i < offers.length; i++) {
    const skills = offers[i].skills || [];

    for (let j = 0; j < skills.length; j++) {
      const skill = skills[j];

      if (skillCount[skill]) {
        skillCount[skill] = skillCount[skill] + 1;
      } else {
        skillCount[skill] = 1;
      }
    }
  }

  const topSkills = Object.keys(skillCount)
    .map(function(skill) {
      return { name: skill, count: skillCount[skill] };
    })
    .sort(function(a, b) {
      return b.count - a.count;
    })
    .slice(0, 10);


  const locationCount = {};

  for (let i = 0; i < offers.length; i++) {
    const location = offers[i].location || "Not specified";

    if (locationCount[location]) {
      locationCount[location] = locationCount[location] + 1;
    } else {
      locationCount[location] = 1;
    }
  }

  const topLocations = Object.keys(locationCount)
    .map(function(location) {
      return { name: location, count: locationCount[location] };
    })
    .sort(function(a, b) {
      return b.count - a.count;
    })
    .slice(0, 10);


  const companyCount = {};

  for (let i = 0; i < offers.length; i++) {
    const company = offers[i].company || "Unknown";

    if (companyCount[company]) {
      companyCount[company] = companyCount[company] + 1;
    } else {
      companyCount[company] = 1;
    }
  }

  const topCompanies = Object.keys(companyCount)
    .map(function(company) {
      return { name: company, count: companyCount[company] };
    })
    .sort(function(a, b) {
      return b.count - a.count;
    })
    .slice(0, 10);



  const contractTypeDistribution = {};

  for (let i = 0; i < offers.length; i++) {
    const contracts = offers[i].contractTypes || [];

    for (let j = 0; j < contracts.length; j++) {
      const contract = contracts[j];

      if (contractTypeDistribution[contract]) {
        contractTypeDistribution[contract] = contractTypeDistribution[contract] + 1;
      } else {
        contractTypeDistribution[contract] = 1;
      }
    }
  }


  const remoteDistribution = {};

  for (let i = 0; i < offers.length; i++) {
    const remote = offers[i].remote || "none";

    if (remoteDistribution[remote]) {
      remoteDistribution[remote] = remoteDistribution[remote] + 1;
    } else {
      remoteDistribution[remote] = 1;
    }
  }

  const salariesMin = [];
  const salariesMax = [];

  for (let i = 0; i < offers.length; i++) {
    const offer = offers[i];

    if (offer.salaryMin && offer.salaryMin > 0) {
      salariesMin.push(offer.salaryMin);
    }

    if (offer.salaryMax && offer.salaryMax > 0) {
      salariesMax.push(offer.salaryMax);
    }
  }

  let salaryStats = null;

  if (salariesMin.length > 0) {

    function average(arr) {
      let total = 0;
      for (let i = 0; i < arr.length; i++) {
        total = total + arr[i];
      }
      return Math.round(total / arr.length);
    }

    salaryStats = {
      averageMin: average(salariesMin),
      averageMax: average(salariesMax),
      lowestMin: Math.min.apply(null, salariesMin),
      highestMax: Math.max.apply(null, salariesMax),
      offersWithSalary: salariesMin.length,
      offersWithoutSalary: totalOffers - salariesMin.length,
    };
  }

  
  const experienceDistribution = {
    "0": 0,
    "1": 0,
    "2": 0,
    "3+": 0,
    "not specified": 0,
  };

  for (let i = 0; i < offers.length; i++) {
    const exp = offers[i].requiredExperience;

    if (exp === null || exp === undefined) {
      experienceDistribution["not specified"] = experienceDistribution["not specified"] + 1;
    } else if (exp === 0) {
      experienceDistribution["0"] = experienceDistribution["0"] + 1;
    } else if (exp === 1) {
      experienceDistribution["1"] = experienceDistribution["1"] + 1;
    } else if (exp === 2) {
      experienceDistribution["2"] = experienceDistribution["2"] + 1;
    } else {
      experienceDistribution["3+"] = experienceDistribution["3+"] + 1;
    }
  }

  return {
    totalOffers: totalOffers,
    topSkills: topSkills,
    topLocations: topLocations,
    topCompanies: topCompanies,
    contractTypeDistribution: contractTypeDistribution,
    remoteDistribution: remoteDistribution,
    salaryStats: salaryStats,
    experienceDistribution: experienceDistribution,
  };
}

module.exports = { computeStats };
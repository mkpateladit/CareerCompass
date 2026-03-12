const { useState, useEffect } = React;   

// ------------------------------------------------------------
//  HELPER: rank → approximate percentile (for display/prediction)
// ------------------------------------------------------------
const JEE_ADV_TOTAL = 200000;   // ~2 lakh candidates
const JEE_MAINS_TOTAL = 1200000; // ~12 lakh
const NEET_TOTAL = 2000000;      // ~20 lakh

const rankToPercentile = (rank, total) => {
  if (!rank) return null;
  return Math.max(0, 100 - (rank / total) * 100);
};

// ------------------------------------------------------------
//  UPDATED COLLEGE DATA (with accurate fees & ranks converted to %ile)
// ------------------------------------------------------------

// ---------- IITs (JEE Advanced) ----------
const IIT_COLLEGES = [
  { name: "IIT Bombay", city: "Mumbai", type: "IIT", fees: 280000, branches: {
      "Computer Science & Engineering": { general: rankToPercentile(66, JEE_ADV_TOTAL), obc: 99.5, sc: 98, st: 96 },
      "Electrical Engineering": { general: rankToPercentile(433, JEE_ADV_TOTAL), obc: 99, sc: 97, st: 95 },
      "Mechanical Engineering": { general: rankToPercentile(1834, JEE_ADV_TOTAL), obc: 98, sc: 95, st: 92 },
      "Aerospace Engineering": { general: rankToPercentile(2361, JEE_ADV_TOTAL), obc: 98.5, sc: 96, st: 94 },
      "Civil Engineering": { general: rankToPercentile(4250, JEE_ADV_TOTAL), obc: 97, sc: 94, st: 91 }
  }},
  { name: "IIT Delhi", city: "New Delhi", type: "IIT", fees: 270000, branches: {
      "Computer Science & Engineering": { general: rankToPercentile(126, JEE_ADV_TOTAL), obc: 99.4, sc: 97.5, st: 95.5 },
      "Electrical Engineering": { general: rankToPercentile(605, JEE_ADV_TOTAL), obc: 98.8, sc: 96.5, st: 94 },
      "Mechanical Engineering": { general: rankToPercentile(1862, JEE_ADV_TOTAL), obc: 97.5, sc: 94.5, st: 91 },
      "Civil Engineering": { general: rankToPercentile(4302, JEE_ADV_TOTAL), obc: 97, sc: 94, st: 90 }
  }},
  { name: "IIT Madras", city: "Chennai", type: "IIT", fees: 268000, branches: {
      "Computer Science & Engineering": { general: rankToPercentile(171, JEE_ADV_TOTAL), obc: 99.3, sc: 97.2, st: 95 },
      "Electrical Engineering": { general: rankToPercentile(849, JEE_ADV_TOTAL), obc: 98.5, sc: 96, st: 93 },
      "Mechanical Engineering": { general: rankToPercentile(2468, JEE_ADV_TOTAL), obc: 97.2, sc: 94, st: 90 },
      "Aerospace Engineering": { general: rankToPercentile(3211, JEE_ADV_TOTAL), obc: 96.8, sc: 93.5, st: 89 },
      "Civil Engineering": { general: rankToPercentile(6112, JEE_ADV_TOTAL), obc: 95.5, sc: 91, st: 86 }
  }},
  { name: "IIT Kanpur", city: "Kanpur", type: "IIT", fees: 276000, branches: {
      "Computer Science & Engineering": { general: rankToPercentile(271, JEE_ADV_TOTAL), obc: 99.1, sc: 96.8, st: 94.5 },
      "Electrical Engineering": { general: rankToPercentile(1146, JEE_ADV_TOTAL), obc: 98.2, sc: 95.5, st: 92 },
      "Mechanical Engineering": { general: rankToPercentile(2771, JEE_ADV_TOTAL), obc: 97, sc: 93.5, st: 89 },
      "Aerospace Engineering": { general: rankToPercentile(3805, JEE_ADV_TOTAL), obc: 96.2, sc: 92, st: 87 },
      "Civil Engineering": { general: rankToPercentile(6161, JEE_ADV_TOTAL), obc: 95, sc: 90.5, st: 85 }
  }},
  { name: "IIT Kharagpur", city: "Kharagpur", type: "IIT", fees: 284000, branches: {
      "Computer Science & Engineering": { general: rankToPercentile(466, JEE_ADV_TOTAL), obc: 98.8, sc: 96, st: 93 },
      "Electronics & Communication": { general: rankToPercentile(2185, JEE_ADV_TOTAL), obc: 97.5, sc: 94, st: 90 },
      "Electrical Engineering": { general: rankToPercentile(1985, JEE_ADV_TOTAL), obc: 97.8, sc: 94.5, st: 91 },
      "Mechanical Engineering": { general: rankToPercentile(4016, JEE_ADV_TOTAL), obc: 96, sc: 92, st: 87 },
      "Aerospace Engineering": { general: rankToPercentile(4487, JEE_ADV_TOTAL), obc: 95.8, sc: 91.5, st: 86 },
      "Civil Engineering": { general: rankToPercentile(7774, JEE_ADV_TOTAL), obc: 94, sc: 89, st: 83 }
  }},
  { name: "IIT Roorkee", city: "Roorkee", type: "IIT", fees: 266000, branches: {
      "Computer Science & Engineering": { general: rankToPercentile(592, JEE_ADV_TOTAL), obc: 98.5, sc: 95.5, st: 92 },
      "Electronics & Communication": { general: rankToPercentile(1486, JEE_ADV_TOTAL), obc: 98, sc: 95, st: 91 },
      "Electrical Engineering": { general: rankToPercentile(2091, JEE_ADV_TOTAL), obc: 97.5, sc: 94, st: 89 },
      "Mechanical Engineering": { general: rankToPercentile(3897, JEE_ADV_TOTAL), obc: 96, sc: 92, st: 87 },
      "Civil Engineering": { general: rankToPercentile(6870, JEE_ADV_TOTAL), obc: 94.5, sc: 89.5, st: 84 }
  }},
  { name: "IIT Gandhinagar", city: "Gandhinagar", type: "IIT", fees: 284000, branches: {
      "Computer Science & Engineering": { general: rankToPercentile(2020, JEE_ADV_TOTAL), obc: 96, sc: 91, st: 87 },
      "Electrical Engineering": { general: rankToPercentile(3931, JEE_ADV_TOTAL), obc: 93, sc: 88, st: 83 },
      "Mechanical Engineering": { general: rankToPercentile(6904, JEE_ADV_TOTAL), obc: 90, sc: 84, st: 79 },
      "Civil Engineering": { general: rankToPercentile(10796, JEE_ADV_TOTAL), obc: 87, sc: 80, st: 75 }
  }}
];

// ---------- NITs, IIITs, Top Pvt (JEE Mains) ----------
const JEE_MAINS_COLLEGES = [
  // NITs
  { name: "NIT Trichy", city: "Tiruchirappalli", type: "NIT", fees: 160000, branches: {
      "Computer Science & Engineering": { general: rankToPercentile(1509, JEE_MAINS_TOTAL), obc: 97, sc: 90, st: 85 },
      "Electronics & Communication": { general: rankToPercentile(3105, JEE_MAINS_TOTAL), obc: 95, sc: 88, st: 82 },
      "Electrical Engineering": { general: rankToPercentile(5123, JEE_MAINS_TOTAL), obc: 92, sc: 84, st: 77 },
      "Mechanical Engineering": { general: rankToPercentile(8494, JEE_MAINS_TOTAL), obc: 89, sc: 80, st: 72 },
      "Civil Engineering": { general: rankToPercentile(16900, JEE_MAINS_TOTAL), obc: 83, sc: 72, st: 63 }
  }},
  { name: "NIT Surathkal", city: "Surathkal", type: "NIT", fees: 160000, branches: {
      "Computer Science & Engineering": { general: rankToPercentile(1984, JEE_MAINS_TOTAL), obc: 96.5, sc: 89, st: 84 },
      "Information Technology": { general: rankToPercentile(2994, JEE_MAINS_TOTAL), obc: 95, sc: 87, st: 81 },
      "Electronics & Communication": { general: rankToPercentile(4500, JEE_MAINS_TOTAL), obc: 93, sc: 85, st: 78 },
      "Electrical Engineering": { general: rankToPercentile(6400, JEE_MAINS_TOTAL), obc: 91, sc: 82, st: 74 },
      "Mechanical Engineering": { general: rankToPercentile(10500, JEE_MAINS_TOTAL), obc: 87, sc: 76, st: 67 },
      "Civil Engineering": { general: rankToPercentile(19500, JEE_MAINS_TOTAL), obc: 81, sc: 68, st: 58 }
  }},
  { name: "NIT Warangal", city: "Warangal", type: "NIT", fees: 160000, branches: {
      "Computer Science & Engineering": { general: rankToPercentile(2413, JEE_MAINS_TOTAL), obc: 96, sc: 88, st: 83 },
      "Electronics & Communication": { general: rankToPercentile(4900, JEE_MAINS_TOTAL), obc: 92.5, sc: 84, st: 77 },
      "Electrical Engineering": { general: rankToPercentile(6900, JEE_MAINS_TOTAL), obc: 90, sc: 81, st: 73 },
      "Mechanical Engineering": { general: rankToPercentile(12400, JEE_MAINS_TOTAL), obc: 85, sc: 73, st: 64 },
      "Civil Engineering": { general: rankToPercentile(21500, JEE_MAINS_TOTAL), obc: 79, sc: 65, st: 55 }
  }},
  // SVNIT Surat (existing, update fees)
  { name: "NIT Surat (SVNIT)", city: "Surat", type: "NIT", fees: 160000, branches: {
      "Computer Science & Engineering": { general: rankToPercentile(7000, JEE_MAINS_TOTAL), obc: 93, sc: 86, st: 80 },
      "Electronics & Communication": { general: rankToPercentile(11000, JEE_MAINS_TOTAL), obc: 88, sc: 80, st: 73 },
      "Electrical Engineering": { general: rankToPercentile(16500, JEE_MAINS_TOTAL), obc: 84, sc: 75, st: 67 },
      "Mechanical Engineering": { general: rankToPercentile(22500, JEE_MAINS_TOTAL), obc: 79, sc: 68, st: 59 },
      "Civil Engineering": { general: rankToPercentile(33000, JEE_MAINS_TOTAL), obc: 72, sc: 59, st: 49 }
  }},
  // IIITs
  { name: "IIIT Hyderabad", city: "Hyderabad", type: "IIIT", fees: 450000, branches: {
      "Computer Science & Engineering": { general: rankToPercentile(770, JEE_MAINS_TOTAL), obc: 98, sc: 94, st: 90 },
      "Electronics & Communication": { general: rankToPercentile(1200, JEE_MAINS_TOTAL), obc: 96, sc: 91, st: 86 }
  }},
  { name: "IIIT Allahabad", city: "Prayagraj", type: "IIIT", fees: 180000, branches: {
      "Computer Science & Engineering": { general: rankToPercentile(5378, JEE_MAINS_TOTAL), obc: 93, sc: 86, st: 80 },
      "Information Technology": { general: rankToPercentile(5378, JEE_MAINS_TOTAL), obc: 93, sc: 86, st: 80 },
      "Electronics & Communication": { general: rankToPercentile(9270, JEE_MAINS_TOTAL), obc: 89, sc: 81, st: 74 }
  }},
  { name: "IIIT Vadodara", city: "Vadodara", type: "IIIT", fees: 250000, branches: {
      "Computer Science & Engineering": { general: rankToPercentile(21060, JEE_MAINS_TOTAL), obc: 79, sc: 66, st: 57 },
      "Information Technology": { general: rankToPercentile(24053, JEE_MAINS_TOTAL), obc: 77, sc: 64, st: 54 },
      "Electronics & Communication": { general: rankToPercentile(31029, JEE_MAINS_TOTAL), obc: 71, sc: 57, st: 47 },
      "Artificial Intelligence": { general: rankToPercentile(23173, JEE_MAINS_TOTAL), obc: 78, sc: 65, st: 55 }
  }},
  // DAIICT (already in data)
  { name: "DAIICT (DA-IICT)", city: "Gandhinagar", type: "Deemed", fees: 335000, branches: {
      "Computer Science & Engineering": { general: 99, obc: 97, sc: 90, st: 85 },
      "Information Technology": { general: 98, obc: 95, sc: 88, st: 83 },
      "Electronics & Communication": { general: 95, obc: 92, sc: 85, st: 79 }
  }},
  // Nirma (JEE)
  { name: "Nirma University (JEE)", city: "Ahmedabad", type: "Private", fees: 295000, branches: {
      "Computer Science & Engineering": { general: rankToPercentile(222, JEE_MAINS_TOTAL), obc: 92, sc: 86, st: 80 },
      "Electronics & Communication": { general: rankToPercentile(428, JEE_MAINS_TOTAL), obc: 86, sc: 80, st: 73 }
  }},
  // VIT Vellore
  { name: "VIT Vellore", city: "Vellore", type: "Private", fees: 220000, branches: {
      "Computer Science & Engineering": { general: 90, obc: 87, sc: 80, st: 74 },
      "Electronics & Communication": { general: 87, obc: 84, sc: 77, st: 70 },
      "Mechanical Engineering": { general: 82, obc: 78, sc: 71, st: 64 }
  }}
];

// ---------- Gujarat Engineering (GUJCET) ----------
const GUJCET_COLLEGES = [
  { name: "LDCE (L.D. College of Engineering)", city: "Ahmedabad", type: "Government", fees: 1500, branches: {
      "Computer Science & Engineering": { general: 98, obc: 95, sc: 85, st: 80 },
      "Information Technology": { general: 96, obc: 92, sc: 82, st: 76 },
      "Electronics & Communication": { general: 93, obc: 89, sc: 79, st: 72 },
      "Electrical Engineering": { general: 88, obc: 83, sc: 73, st: 66 },
      "Mechanical Engineering": { general: 85, obc: 80, sc: 70, st: 62 },
      "Civil Engineering": { general: 80, obc: 74, sc: 64, st: 56 }
  }},
  { name: "BVM Engineering College", city: "Vallabh Vidyanagar", type: "Government Aided", fees: 1500, branches: {
      "Computer Science & Engineering": { general: 95, obc: 91, sc: 80, st: 74 },
      "Information Technology": { general: 93, obc: 89, sc: 78, st: 71 },
      "Electronics & Communication": { general: 90, obc: 85, sc: 75, st: 68 },
      "Mechanical Engineering": { general: 82, obc: 77, sc: 67, st: 60 },
      "Civil Engineering": { general: 76, obc: 70, sc: 60, st: 52 }
  }},
  { name: "VGEC Ahmedabad", city: "Ahmedabad", type: "Government", fees: 1500, branches: {
      "Computer Science & Engineering": { general: 1000, obc: 92, sc: 81, st: 74 },
      "Information Technology": { general: 1650, obc: 89, sc: 77, st: 69 },
      "Electronics & Communication": { general: 5237, obc: 80, sc: 67, st: 58 },
      "Electrical Engineering": { general: 8500, obc: 74, sc: 60, st: 50 },
      "Mechanical Engineering": { general: 12000, obc: 69, sc: 54, st: 43 }
  }},
  { name: "Nirma University", city: "Ahmedabad", type: "Private", fees: 295000, branches: {
      "Computer Science & Engineering": { general: 90, obc: 85, sc: 74, st: 67 },
      "Information Technology": { general: 87, obc: 82, sc: 71, st: 64 },
      "Electronics & Communication": { general: 84, obc: 79, sc: 68, st: 61 },
      "Chemical Engineering": { general: 78, obc: 72, sc: 61, st: 54 }
  }},
  { name: "PDEU Gandhinagar", city: "Gandhinagar", type: "Private", fees: 336000, branches: {
      "Computer Science & Engineering": { general: 1500, obc: 88, sc: 77, st: 70 },
      "Information Technology": { general: 2200, obc: 84, sc: 72, st: 64 },
      "Electronics & Communication": { general: 2800, obc: 81, sc: 69, st: 60 }
  }},
  { name: "DDU Nadiad (GIA)", city: "Nadiad", type: "Government Aided", fees: 1500, branches: {
      "Computer Science & Engineering": { general: 650, obc: 83, sc: 72, st: 65 },
      "Information Technology": { general: 1100, obc: 80, sc: 69, st: 62 },
      "Electronics & Communication": { general: 1550, obc: 76, sc: 65, st: 58 }
  }},
  { name: "MSU Vadodara", city: "Vadodara", type: "Government", fees: 1500, branches: {
      "Computer Science & Engineering": { general: 1400, obc: 86, sc: 75, st: 68 },
      "Electronics & Communication": { general: 3800, obc: 79, sc: 67, st: 59 },
      "Electrical Engineering": { general: 6500, obc: 72, sc: 59, st: 50 },
      "Mechanical Engineering": { general: 7800, obc: 70, sc: 56, st: 47 }
  }}
];

// ---------- Medical (NEET) ----------
const NEET_COLLEGES = [
  { name: "AIIMS New Delhi", city: "New Delhi", type: "AIIMS", branch: "MBBS", cutoff: { general: rankToPercentile(57, NEET_TOTAL), obc: 99.5, sc: 98, st: 97 }, fees: 1628 },
  { name: "MAMC New Delhi", city: "New Delhi", type: "Government", branch: "MBBS", cutoff: { general: rankToPercentile(107, NEET_TOTAL), obc: 99, sc: 97, st: 95 }, fees: 2500 },
  { name: "JIPMER Puducherry", city: "Puducherry", type: "JIPMER", branch: "MBBS", cutoff: { general: rankToPercentile(270, NEET_TOTAL), obc: 97.5, sc: 95, st: 93 }, fees: 6770 },
  { name: "BJMC Ahmedabad", city: "Ahmedabad", type: "Government", branch: "MBBS", cutoff: { general: rankToPercentile(3100, NEET_TOTAL), obc: 78, sc: 65, st: 58 }, fees: 25000 },
  { name: "Seth GS Medical College", city: "Mumbai", type: "Government", branch: "MBBS", cutoff: { general: rankToPercentile(1250, NEET_TOTAL), obc: 97, sc: 94, st: 92 }, fees: 135000 },
  { name: "KGMU Lucknow", city: "Lucknow", type: "Government", branch: "MBBS", cutoff: { general: rankToPercentile(1100, NEET_TOTAL), obc: 96, sc: 93, st: 90 }, fees: 54600 },
  { name: "Madras Medical College", city: "Chennai", type: "Government", branch: "MBBS", cutoff: { general: rankToPercentile(2300, NEET_TOTAL), obc: 95, sc: 91, st: 88 }, fees: 19215 },
  // BDS colleges
  { name: "Govt. Dental College Ahmedabad", city: "Ahmedabad", type: "Government", branch: "BDS", cutoff: { general: rankToPercentile(120000, NEET_TOTAL), obc: 70, sc: 55, st: 45 }, fees: 20000 },
  { name: "AMC Dental College", city: "Ahmedabad", type: "Government Aided", branch: "BDS", cutoff: { general: rankToPercentile(300000, NEET_TOTAL), obc: 55, sc: 40, st: 32 }, fees: 500000 },
  // Veterinary (added under medical)
  { name: "College of Veterinary Science Anand", city: "Anand", type: "Government", branch: "BVSc", cutoff: { general: rankToPercentile(27406, NEET_TOTAL), obc: 92, sc: 85, st: 78 }, fees: 21250 }
];

const GUJCET_MEDICAL_COLLEGES = [
  { name: "B.J. Medical College", city: "Ahmedabad", type: "Government", branch: "MBBS", cutoff: { general: 85, obc: 78, sc: 65, st: 58 }, fees: 25000 },
  { name: "Smt. NHL Municipal Medical College", city: "Ahmedabad", type: "Government", branch: "MBBS", cutoff: { general: 80, obc: 73, sc: 60, st: 53 }, fees: 25000 },
  { name: "Govt. Medical College Surat", city: "Surat", type: "Government", branch: "MBBS", cutoff: { general: 76, obc: 69, sc: 55, st: 48 }, fees: 25000 },
  { name: "L.M. College of Pharmacy", city: "Ahmedabad", type: "Government Aided", branch: "B.Pharm", cutoff: { general: 60, obc: 53, sc: 39, st: 32 }, fees: 25000 },
  { name: "College of Veterinary Science Anand", city: "Anand", type: "Government", branch: "BVSc", cutoff: { general: 98.5, obc: 95, sc: 88, st: 82 }, fees: 21250 }
];

// ------------------------------------------------------------
//  PREDICTION ENGINE (unchanged logic, uses cutoff numbers)
// ------------------------------------------------------------
function predictCareers(profile) {
  const { stream, boardMarks, gujcetScore, jeeMainsPercentile, jeeAdvancedRank, neetPercentile, interests, incomeGroup, caste } = profile;
  const category = caste === "General" ? "general" : caste === "OBC" ? "obc" : caste === "SC" ? "sc" : "st";
  const maxFees = incomeGroup === "Below 1L" ? 30000 : incomeGroup === "1L-3L" ? 100000 : incomeGroup === "3L-8L" ? 300000 : Infinity;

  const results = { gujcetEngineering: [], jeeMainsColleges: [], iitColleges: [], medicalGujcet: [], medicalNeet: [], recommendedBranches: [], topPick: null };

  if (stream === "PCM") {
    const branchScores = {};
    ENGINEERING_BRANCHES.forEach(b => {
      let score = 0;
      if (b.includes("Computer") || b.includes("Information") || b.includes("Data")) {
        if (interests.includes("Technology") || interests.includes("Coding")) score += 30;
      }
      if (b.includes("Electronics")) { if (interests.includes("Electronics") || interests.includes("Technology")) score += 25; }
      if (b.includes("Mechanical") || b.includes("Aerospace")) { if (interests.includes("Machines") || interests.includes("Physics")) score += 25; }
      if (b.includes("Civil")) { if (interests.includes("Construction") || interests.includes("Design")) score += 20; }
      if (b.includes("Chemical") || b.includes("Biotech")) { if (interests.includes("Chemistry") || interests.includes("Biology")) score += 20; }
      if (boardMarks >= 90) score += 15;
      else if (boardMarks >= 80) score += 10;
      else if (boardMarks >= 70) score += 5;
      branchScores[b] = score;
    });
    results.recommendedBranches = Object.entries(branchScores).sort((a, b) => b[1] - a[1]).slice(0, 3).map(e => e[0]);

    if (gujcetScore) {
      const combinedScore = gujcetScore * 0.6 + boardMarks * 0.4;
      GUJCET_COLLEGES.forEach(college => {
        results.recommendedBranches.forEach(branch => {
          if (college.branches[branch]) {
            const cutoff = college.branches[branch][category];
            if (combinedScore >= cutoff - 5 && college.fees <= maxFees) {
              results.gujcetEngineering.push({ college: college.name, city: college.city, type: college.type, branch, cutoff, yourScore: Math.round(combinedScore), eligible: combinedScore >= cutoff, fees: college.fees });
            }
          }
        });
      });
      results.gujcetEngineering.sort((a, b) => b.cutoff - a.cutoff);
    }

    if (jeeMainsPercentile) {
      JEE_MAINS_COLLEGES.forEach(college => {
        results.recommendedBranches.forEach(branch => {
          if (college.branches[branch]) {
            const cutoff = college.branches[branch][category];
            if (jeeMainsPercentile >= cutoff - 3 && college.fees <= maxFees) {
              results.jeeMainsColleges.push({ college: college.name, city: college.city, type: college.type, branch, cutoff, yourScore: jeeMainsPercentile, eligible: jeeMainsPercentile >= cutoff, fees: college.fees });
            }
          }
        });
      });
      results.jeeMainsColleges.sort((a, b) => b.cutoff - a.cutoff);
    }

    if (jeeAdvancedRank) {
      const rankPercent = Math.max(0, 100 - (jeeAdvancedRank / 200000) * 100);
      IIT_COLLEGES.forEach(college => {
        results.recommendedBranches.forEach(branch => {
          if (college.branches[branch]) {
            const cutoff = college.branches[branch][category];
            if (rankPercent >= cutoff - 2 && college.fees <= maxFees) {
              results.iitColleges.push({ college: college.name, city: college.city, type: "IIT", branch, cutoff, yourScore: Math.round(rankPercent * 10) / 10, eligible: rankPercent >= cutoff, fees: college.fees, rank: jeeAdvancedRank });
            }
          }
        });
      });
      results.iitColleges.sort((a, b) => b.cutoff - a.cutoff);
    }
  }

  if (stream === "PCB" || stream === "PCMB") {
    if (neetPercentile) {
      NEET_COLLEGES.forEach(college => {
        const cutoff = college.cutoff[category];
        if (neetPercentile >= cutoff - 3 && college.fees <= maxFees) {
          results.medicalNeet.push({ college: college.name, city: college.city, type: college.type, branch: college.branch, cutoff, yourScore: neetPercentile, eligible: neetPercentile >= cutoff, fees: college.fees });
        }
      });
      results.medicalNeet.sort((a, b) => b.cutoff - a.cutoff);
    }

    if (boardMarks) {
      const medScore = boardMarks;
      GUJCET_MEDICAL_COLLEGES.forEach(college => {
        const cutoff = college.cutoff[category];
        if (medScore >= cutoff - 5 && college.fees <= maxFees) {
          results.medicalGujcet.push({ college: college.name, city: college.city, type: college.type, branch: college.branch, cutoff, yourScore: Math.round(medScore), eligible: medScore >= cutoff, fees: college.fees });
        }
      });
      results.medicalGujcet.sort((a, b) => b.cutoff - a.cutoff);
    }

    results.recommendedBranches = interests.includes("Surgery") || interests.includes("Medicine") ? ["MBBS", "BDS (Dentistry)"] : interests.includes("Pharmacy") ? ["B.Pharm", "MBBS"] : ["MBBS", "BAMS (Ayurveda)", "B.Pharm"];
  }

  const allEligible = [
    ...results.iitColleges.filter(c => c.eligible),
    ...results.jeeMainsColleges.filter(c => c.eligible),
    ...results.gujcetEngineering.filter(c => c.eligible),
    ...results.medicalNeet.filter(c => c.eligible),
    ...results.medicalGujcet.filter(c => c.eligible),
  ];
  if (allEligible.length > 0) results.topPick = allEligible[0];

  return results;
}

// ------------------------------------------------------------
//  COMPONENTS (unchanged styling)
// ------------------------------------------------------------
const ENGINEERING_BRANCHES = [
  "Computer Science & Engineering", "Information Technology", "Electronics & Communication",
  "Electrical Engineering", "Mechanical Engineering", "Civil Engineering", "Chemical Engineering",
  "Biotechnology", "Aerospace Engineering", "Data Science & AI",
];

const INTERESTS_PCM = ["Technology", "Coding", "Electronics", "Machines", "Physics", "Chemistry", "Construction", "Design", "Mathematics", "Biology"];
const INTERESTS_PCB = ["Medicine", "Surgery", "Pharmacy", "Research", "Nursing", "Biology", "Chemistry", "Helping Others", "Ayurveda", "Dentistry"];
const steps = ["Personal Info", "Academic Scores", "Interests & Income", "Results"];

function StepIndicator({ current }) {
  return (
    <div style={{ display: "flex", justifyContent: "center", gap: 0, marginBottom: 36 }}>
      {steps.map((s, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
            <div style={{
              width: 36, height: 36, borderRadius: "50%",
              background: i < current ? "#10b981" : i === current ? "#6366f1" : "#1e293b",
              border: `2px solid ${i <= current ? (i < current ? "#10b981" : "#6366f1") : "#334155"}`,
              display: "flex", alignItems: "center", justifyContent: "center",
              color: i <= current ? "#fff" : "#64748b", fontSize: 14, fontWeight: 700,
              transition: "all 0.3s"
            }}>
              {i < current ? "✓" : i + 1}
            </div>
            <span style={{ fontSize: 11, color: i === current ? "#a5b4fc" : "#64748b", whiteSpace: "nowrap" }}>{s}</span>
          </div>
          {i < steps.length - 1 && (
            <div style={{ width: 60, height: 2, background: i < current ? "#10b981" : "#1e293b", margin: "0 4px", marginBottom: 18, transition: "background 0.3s" }} />
          )}
        </div>
      ))}
    </div>
  );
}

function FieldGroup({ label, children }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <label style={{ display: "block", fontSize: 13, color: "#94a3b8", marginBottom: 8, fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase" }}>{label}</label>
      {children}
    </div>
  );
}

function Input({ value, onChange, type = "text", placeholder, min, max }) {
  return (
    <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} min={min} max={max}
      style={{ width: "100%", padding: "11px 14px", background: "#0f172a", border: "1.5px solid #334155", borderRadius: 8, color: "#e2e8f0", fontSize: 15, outline: "none", boxSizing: "border-box", transition: "border 0.2s" }}
      onFocus={e => e.target.style.border = "1.5px solid #6366f1"}
      onBlur={e => e.target.style.border = "1.5px solid #334155"}
    />
  );
}

function Select({ value, onChange, options }) {
  return (
    <select value={value} onChange={e => onChange(e.target.value)}
      style={{ width: "100%", padding: "11px 14px", background: "#0f172a", border: "1.5px solid #334155", borderRadius: 8, color: value ? "#e2e8f0" : "#64748b", fontSize: 15, outline: "none", boxSizing: "border-box" }}>
      <option value="">— Select —</option>
      {options.map(o => <option key={o} value={o}>{o}</option>)}
    </select>
  );
}

function CollegeCard({ item, rank }) {
  const eligible = item.eligible;
  return (
    <div style={{
      background: eligible ? "linear-gradient(135deg,#0f2a1e,#0f172a)" : "#0f172a",
      border: `1.5px solid ${eligible ? "#10b981" : "#1e293b"}`,
      borderRadius: 12, padding: "16px 20px", marginBottom: 12,
      position: "relative", overflow: "hidden"
    }}>
      {rank === 1 && eligible && (
        <div style={{ position: "absolute", top: 0, right: 0, background: "#f59e0b", color: "#000", fontSize: 11, fontWeight: 800, padding: "4px 10px", borderRadius: "0 12px 0 8px" }}>⭐ TOP PICK</div>
      )}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 8 }}>
        <div>
          <div style={{ fontWeight: 700, color: "#e2e8f0", fontSize: 16 }}>{item.college}</div>
          <div style={{ color: "#94a3b8", fontSize: 13, marginTop: 3 }}>{item.city} • <span style={{ color: "#818cf8" }}>{item.type}</span></div>
          <div style={{ color: "#c4b5fd", fontSize: 14, marginTop: 6, fontWeight: 600 }}>{item.branch}</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: 11, color: "#64748b" }}>Cutoff</div>
          <div style={{ fontSize: 22, fontWeight: 800, color: eligible ? "#10b981" : "#f87171" }}>{typeof item.cutoff === 'number' ? item.cutoff.toFixed(2) : item.cutoff}</div>
          <div style={{ fontSize: 11, color: "#64748b" }}>Your Score</div>
          <div style={{ fontSize: 16, fontWeight: 700, color: "#e2e8f0" }}>{item.yourScore}{item.rank ? ` (Rank ${item.rank.toLocaleString()})` : ""}</div>
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 12, borderTop: "1px solid #1e293b", paddingTop: 10 }}>
        <div style={{
          background: eligible ? "#064e3b" : "#450a0a",
          color: eligible ? "#34d399" : "#f87171",
          fontSize: 12, fontWeight: 700, padding: "3px 10px", borderRadius: 20
        }}>
          {eligible ? "✓ ELIGIBLE" : "⚠ NEAR CUTOFF"}
        </div>
        <div style={{ color: "#94a3b8", fontSize: 13 }}>
          Fees: <span style={{ color: "#fbbf24", fontWeight: 600 }}>₹{item.fees.toLocaleString()}/yr</span>
        </div>
      </div>
    </div>
  );
}

function Section({ title, icon, children, color = "#6366f1" }) {
  const [open, setOpen] = useState(true);
  return (
    <div style={{ marginBottom: 28 }}>
      <div onClick={() => setOpen(!open)} style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", marginBottom: open ? 14 : 0 }}>
        <div style={{ width: 38, height: 38, borderRadius: 10, background: color + "22", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>{icon}</div>
        <div style={{ fontWeight: 700, fontSize: 17, color: "#e2e8f0", flex: 1 }}>{title}</div>
        <div style={{ color: "#64748b", fontSize: 18 }}>{open ? "▾" : "▸"}</div>
      </div>
      {open && children}
    </div>
  );
}

// NEW: Financial Aid component
function FinancialAidInfo({ incomeGroup, caste }) {
  const schemes = [];
  if (incomeGroup === "Below 1L") {
    schemes.push({ name: "Mukhyamantri Yuva Swavalamban Yojana (MYSY)", desc: "Up to 50% tuition (max ₹2L) for 80+ percentile, income < ₹6L" });
    schemes.push({ name: "Digital Gujarat Scholarships", desc: "Full fee waiver for SC/ST/SEBC/EWS + instrument assistance" });
    schemes.push({ name: "Central Sector Interest Subsidy (CSIS)", desc: "Full interest during moratorium for loans up to ₹10L, income < ₹4.5L" });
    schemes.push({ name: "GUEEDC Education Loan", desc: "Up to ₹10L at 4% interest, collateral-free" });
  } else if (incomeGroup === "1L-3L") {
    schemes.push({ name: "MYSY (if 80+ percentile)", desc: "50% tuition fee assistance" });
    schemes.push({ name: "AICTE Pragati (Girls)", desc: "₹50,000 per annum for technical education" });
    schemes.push({ name: "Bank of Baroda Education Loan", desc: "Interest starting 8.85%, no processing fee up to ₹7.5L" });
  } else if (incomeGroup === "3L-8L") {
    schemes.push({ name: "PM-Vidyalaxmi", desc: "3% interest subvention on loans up to ₹10L, income < ₹8L" });
    schemes.push({ name: "Reliance Foundation Scholarship", desc: "Merit-based for JEE rank holders" });
  }
  if (caste === "SC" || caste === "ST") {
    schemes.push({ name: "Dr. Baba Saheb Ambedkar Loan", desc: "₹15L at 4% for foreign technical courses" });
  }
  schemes.push({ name: "SBI Education Loan", desc: "Up to ₹50L, 0.50% concession for girl students" });

  return (
    <div style={{ background: "#0f172a", border: "1px solid #334155", borderRadius: 12, padding: "16px 20px", marginTop: 16 }}>
      <div style={{ fontWeight: 700, color: "#fbbf24", marginBottom: 10 }}>🎓 Financial Aid & Scholarships</div>
      <div style={{ color: "#94a3b8", fontSize: 14, lineHeight: 1.7 }}>
        {schemes.map((s, i) => (
          <div key={i} style={{ marginBottom: 6 }}>• <strong>{s.name}</strong>: {s.desc}</div>
        ))}
      </div>
    </div>
  );
}

// ------------------------------------------------------------
//  MAIN APP
// ------------------------------------------------------------
function App() {
  const [step, setStep] = useState(0);
  const [profile, setProfile] = useState({
    name: "", stream: "", boardMarks: "", gujcetScore: "", jeeMainsPercentile: "", jeeAdvancedRank: "", neetPercentile: "",
    interests: [], incomeGroup: "", caste: "General", incomeCert: null
  });
  const [results, setResults] = useState(null);

  const set = (k, v) => setProfile(p => ({ ...p, [k]: v }));
  const toggleInterest = (i) => {
    setProfile(p => ({ ...p, interests: p.interests.includes(i) ? p.interests.filter(x => x !== i) : [...p.interests, i] }));
  };

  const handleNext = () => {
    if (step === 2) {
      const r = predictCareers({
        ...profile,
        boardMarks: parseFloat(profile.boardMarks),
        gujcetScore: parseFloat(profile.gujcetScore),
        jeeMainsPercentile: parseFloat(profile.jeeMainsPercentile),
        jeeAdvancedRank: parseInt(profile.jeeAdvancedRank),
        neetPercentile: parseFloat(profile.neetPercentile),
      });
      setResults(r);
    }
    setStep(s => s + 1);
  };

  //   // NEW: Function to call the ML backend
  // const fetchMLPrediction = async (profileData) => {
  //   try {
  //     // List of all possible interests (must match the ones used in training)
  //     const allInterests = [
  //       "Technology", "Coding", "Electronics", "Machines", "Physics", "Chemistry",
  //       "Construction", "Design", "Mathematics", "Biology", "Medicine", "Surgery",
  //       "Pharmacy", "Research", "Nursing", "Helping Others", "Ayurveda", "Dentistry"
  //     ];
  //     // Build binary flags for each interest
  //     const interestFlags = {};
  //     allInterests.forEach(interest => {
  //       const key = `interest_${interest.replace(/\s+/g, '_').replace(/&/g, '')}`;
  //       interestFlags[key] = profileData.interests.includes(interest) ? 1 : 0;
  //     });

  //     const payload = {
  //       stream: profileData.stream,
  //       board_marks: parseFloat(profileData.boardMarks),
  //       gujcet_score: parseFloat(profileData.gujcetScore) || 0,
  //       jee_mains_percentile: parseFloat(profileData.jeeMainsPercentile) || 0,
  //       jee_adv_rank: parseInt(profileData.jeeAdvancedRank) || null,
  //       neet_percentile: parseFloat(profileData.neetPercentile) || 0,
  //       caste: profileData.caste,
  //       income_group: profileData.incomeGroup,
  //       ...interestFlags
  //     };

  //     const response = await fetch('http://localhost:5000/predict', {
  //       method: 'POST',
  //       headers: { 'Content-Type': 'application/json' },
  //       body: JSON.stringify(payload),
  //     });
  //     const data = await response.json();
  //     if (data.recommended_branch) {
  //       setMlPrediction(data.recommended_branch);
  //     } else {
  //       setMlPrediction('No prediction available');
  //     }
  //   } catch (error) {
  //     console.error('ML prediction failed:', error);
  //     setMlPrediction('Error connecting to ML service');
  //   }
  // };

   // ✅ Function to call the ML backend
  const fetchMLPrediction = async (profileData) => {
    try {
      // List of all possible interests (must match the ones used in training)
      const allInterests = [
        "Technology", "Coding", "Electronics", "Machines", "Physics", "Chemistry",
        "Construction", "Design", "Mathematics", "Biology", "Medicine", "Surgery",
        "Pharmacy", "Research", "Nursing", "Helping Others", "Ayurveda", "Dentistry"
      ];
      // Build binary flags for each interest
      const interestFlags = {};
      allInterests.forEach(interest => {
        const key = `interest_${interest.replace(/\s+/g, '_').replace(/&/g, '')}`;
        interestFlags[key] = profileData.interests.includes(interest) ? 1 : 0;
      });

      const payload = {
        stream: profileData.stream,
        board_marks: parseFloat(profileData.boardMarks),
        gujcet_score: parseFloat(profileData.gujcetScore) || 0,
        jee_mains_percentile: parseFloat(profileData.jeeMainsPercentile) || 0,
        jee_adv_rank: parseInt(profileData.jeeAdvancedRank) || null,
        neet_percentile: parseFloat(profileData.neetPercentile) || 0,
        caste: profileData.caste,
        income_group: profileData.incomeGroup,
        ...interestFlags
      };

      const response = await fetch('http://localhost:5000/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      if (data.recommended_branch) {
        setMlPrediction(data.recommended_branch);
      } else {
        setMlPrediction('No prediction available');
      }
    } catch (error) {
      console.error('ML prediction failed:', error);
      setMlPrediction('Error connecting to ML service');
    }
  };

  // NEW: Trigger ML prediction when rule‑based results are ready
  useEffect(() => {
    if (results) {
      fetchMLPrediction(profile);
    }
  }, [results]);
    
  const interestsList = profile.stream === "PCB" ? INTERESTS_PCB : INTERESTS_PCM;

  const canNext = [
    profile.name && profile.stream && profile.caste,
    profile.boardMarks,
    profile.interests.length > 0 && profile.incomeGroup,
    true
  ][step];

  return (
    <div style={{ minHeight: "100vh", background: "#020817", fontFamily: "'Inter', 'Segoe UI', sans-serif", padding: "0 0 60px" }}>
      {/* Header */}
      <div style={{ background: "linear-gradient(135deg,#1e1b4b,#0f172a)", padding: "32px 24px 28px", borderBottom: "1px solid #1e293b", textAlign: "center" }}>
        <div style={{ fontSize: 13, color: "#818cf8", fontWeight: 700, letterSpacing: "0.15em", marginBottom: 8 }}>GUJARAT CLASS 12 • CAREER INTELLIGENCE SYSTEM</div>
        <h1 style={{ margin: 0, fontSize: "clamp(22px,5vw,36px)", fontWeight: 900, background: "linear-gradient(90deg,#818cf8,#c4b5fd,#38bdf8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          CareerCompass
        </h1>
        <p style={{ color: "#64748b", marginTop: 8, fontSize: 14 }}>Smart college & branch prediction based on GUJCET · JEE · NEET</p>
      </div>

      <div style={{ maxWidth: 680, margin: "36px auto 0", padding: "0 16px" }}>
        <StepIndicator current={step} />

        {step === 0 && (
          <div>
            <FieldGroup label="Full Name">
              <Input value={profile.name} onChange={v => set("name", v)} placeholder="Enter your name" />
            </FieldGroup>
            <FieldGroup label="Stream (12th)">
              <div style={{ display: "flex", gap: 12 }}>
                {["PCM", "PCB", "PCMB"].map(s => (
                  <button key={s} onClick={() => set("stream", s)} style={{
                    flex: 1, padding: "12px 8px", borderRadius: 10,
                    background: profile.stream === s ? "#4f46e5" : "#0f172a",
                    border: `2px solid ${profile.stream === s ? "#6366f1" : "#1e293b"}`,
                    color: profile.stream === s ? "#fff" : "#94a3b8", fontWeight: 700, fontSize: 15, cursor: "pointer"
                  }}>{s}</button>
                ))}
              </div>
            </FieldGroup>
            <FieldGroup label="Caste Category">
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                {["General", "OBC", "SC", "ST"].map(c => (
                  <button key={c} onClick={() => set("caste", c)} style={{
                    padding: "9px 20px", borderRadius: 8, cursor: "pointer",
                    background: profile.caste === c ? "#312e81" : "#0f172a",
                    border: `2px solid ${profile.caste === c ? "#6366f1" : "#1e293b"}`,
                    color: profile.caste === c ? "#c4b5fd" : "#64748b", fontWeight: 600
                  }}>{c}</button>
                ))}
              </div>
            </FieldGroup>
          </div>
        )}

        {step === 1 && (
          <div>
            <FieldGroup label="Gujarat Board Marks (%)">
              <Input type="number" value={profile.boardMarks} onChange={v => set("boardMarks", v)} placeholder="e.g. 85.4" min={0} max={100} />
            </FieldGroup>

            {(profile.stream === "PCM" || profile.stream === "PCMB") && (
              <>
                <div style={{ background: "#1e1b4b22", border: "1px solid #312e81", borderRadius: 10, padding: "12px 16px", marginBottom: 20 }}>
                  <div style={{ color: "#818cf8", fontWeight: 700, marginBottom: 4 }}>Engineering Entrance Scores</div>
                  <div style={{ color: "#64748b", fontSize: 13 }}>Fill whichever exams you appeared for. Leave blank if not applicable.</div>
                </div>
                <FieldGroup label="GUJCET Score (out of 120)">
                  <Input type="number" value={profile.gujcetScore} onChange={v => set("gujcetScore", v)} placeholder="e.g. 98 (Leave blank if not given)" min={0} max={120} />
                </FieldGroup>
                <FieldGroup label="JEE Mains Percentile (for NITs, IIITs, DAIICT, Nirma etc.)">
                  <Input type="number" value={profile.jeeMainsPercentile} onChange={v => set("jeeMainsPercentile", v)} placeholder="e.g. 97.5 (Leave blank if not given)" min={0} max={100} />
                </FieldGroup>
                <FieldGroup label="JEE Advanced Rank (for IITs only)">
                  <Input type="number" value={profile.jeeAdvancedRank} onChange={v => set("jeeAdvancedRank", v)} placeholder="e.g. 5000 (Leave blank if not given)" min={1} />
                </FieldGroup>
              </>
            )}

            {(profile.stream === "PCB" || profile.stream === "PCMB") && (
              <>
                <div style={{ background: "#064e3b22", border: "1px solid #065f46", borderRadius: 10, padding: "12px 16px", marginBottom: 20 }}>
                  <div style={{ color: "#34d399", fontWeight: 700, marginBottom: 4 }}>Medical Entrance Scores</div>
                  <div style={{ color: "#64748b", fontSize: 13 }}>Gujarat Board marks used for GUJCET-based medical admissions. NEET for national medical colleges.</div>
                </div>
                <FieldGroup label="NEET Percentile (for MBBS national colleges, AIIMS, JIPMER)">
                  <Input type="number" value={profile.neetPercentile} onChange={v => set("neetPercentile", v)} placeholder="e.g. 92.5 (Leave blank if not given)" min={0} max={100} />
                </FieldGroup>
              </>
            )}
          </div>
        )}

        {step === 2 && (
          <div>
            <FieldGroup label="Select Your Interests (pick all that apply)">
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                {interestsList.map(i => (
                  <button key={i} onClick={() => toggleInterest(i)} style={{
                    padding: "8px 16px", borderRadius: 20, cursor: "pointer", fontSize: 13, fontWeight: 600,
                    background: profile.interests.includes(i) ? "#4f46e5" : "#0f172a",
                    border: `2px solid ${profile.interests.includes(i) ? "#6366f1" : "#1e293b"}`,
                    color: profile.interests.includes(i) ? "#e0e7ff" : "#64748b"
                  }}>{i}</button>
                ))}
              </div>
            </FieldGroup>
            <FieldGroup label="Annual Family Income (for fee eligibility & scholarship)">
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {["Below 1L", "1L-3L", "3L-8L", "Above 8L"].map(g => (
                  <button key={g} onClick={() => set("incomeGroup", g)} style={{
                    padding: "11px 18px", borderRadius: 10, cursor: "pointer", textAlign: "left",
                    background: profile.incomeGroup === g ? "#1e1b4b" : "#0f172a",
                    border: `2px solid ${profile.incomeGroup === g ? "#6366f1" : "#1e293b"}`,
                    color: profile.incomeGroup === g ? "#c4b5fd" : "#64748b", fontWeight: 600
                  }}>
                    ₹ {g}
                    {g === "Below 1L" && <span style={{ color: "#34d399", fontSize: 12, marginLeft: 8 }}>→ Government/low-fee colleges only</span>}
                    {g === "1L-3L" && <span style={{ color: "#fbbf24", fontSize: 12, marginLeft: 8 }}>→ Govt + aided colleges</span>}
                    {g === "3L-8L" && <span style={{ color: "#60a5fa", fontSize: 12, marginLeft: 8 }}>→ Govt + select private</span>}
                    {g === "Above 8L" && <span style={{ color: "#a78bfa", fontSize: 12, marginLeft: 8 }}>→ All colleges</span>}
                  </button>
                ))}
              </div>
            </FieldGroup>

            {/* NEW: Income certificate upload (optional) */}
            <FieldGroup label="Upload Income Certificate (optional)">
              <input type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={(e) => {
                // In a real app you'd parse/extract data; here we just store file name as placeholder
                if (e.target.files[0]) set("incomeCert", e.target.files[0].name);
              }} style={{ color: "#94a3b8", background: "#0f172a", padding: "8px", borderRadius: 8, border: "1px solid #334155", width: "100%" }} />
              {profile.incomeCert && <div style={{ color: "#34d399", fontSize: 13, marginTop: 4 }}>Uploaded: {profile.incomeCert}</div>}
            </FieldGroup>
          </div>
        )}

        {step === 3 && results && (
          <div>
            {/* Summary Banner */}
            <div style={{ background: "linear-gradient(135deg,#1e1b4b,#064e3b22)", border: "1px solid #312e81", borderRadius: 14, padding: "20px 24px", marginBottom: 28 }}>
              <div style={{ fontSize: 13, color: "#818cf8", fontWeight: 700, marginBottom: 4 }}>PREDICTION REPORT FOR</div>
              <div style={{ fontSize: 22, fontWeight: 900, color: "#e2e8f0" }}>{profile.name}</div>
              <div style={{ marginTop: 10, display: "flex", flexWrap: "wrap", gap: 10 }}>
                {[
                  { l: "Stream", v: profile.stream },
                  { l: "Board", v: profile.boardMarks + "%" },
                  { l: "Category", v: profile.caste },
                  { l: "Income", v: "₹" + profile.incomeGroup },
                  profile.gujcetScore && { l: "GUJCET", v: profile.gujcetScore + "/120" },
                  profile.jeeMainsPercentile && { l: "JEE Mains", v: profile.jeeMainsPercentile + "%ile" },
                  profile.jeeAdvancedRank && { l: "JEE Adv Rank", v: "#" + parseInt(profile.jeeAdvancedRank).toLocaleString() },
                  profile.neetPercentile && { l: "NEET", v: profile.neetPercentile + "%ile" },
                ].filter(Boolean).map(({ l, v }) => (
                  <div key={l} style={{ background: "#0f172a", borderRadius: 8, padding: "5px 12px" }}>
                    <span style={{ color: "#64748b", fontSize: 12 }}>{l}: </span>
                    <span style={{ color: "#c4b5fd", fontWeight: 700, fontSize: 13 }}>{v}</span>
                  </div>
                ))}
              </div>
            </div>

            {results.recommendedBranches.length > 0 && (
              <Section title="Recommended Branches for You" icon="🎯" color="#f59e0b">
                <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                  {results.recommendedBranches.map((b, i) => (
                    <div key={b} style={{
                      padding: "8px 18px", borderRadius: 20,
                      background: i === 0 ? "#78350f" : "#1e293b",
                      border: `2px solid ${i === 0 ? "#f59e0b" : "#334155"}`,
                      color: i === 0 ? "#fde68a" : "#94a3b8", fontWeight: 700, fontSize: 14
                    }}>
                      {i === 0 ? "⭐ " : ""}{b}
                    </div>
                  ))}
                </div>
              </Section>
            )}

            {results.gujcetEngineering.length > 0 && (
              <Section title="Gujarat Colleges (GUJCET + Board)" icon="🏛️" color="#6366f1">
                <div style={{ background: "#1e1b4b22", borderRadius: 8, padding: "8px 14px", marginBottom: 12, fontSize: 13, color: "#818cf8" }}>
                  Combined score = 60% GUJCET + 40% Board marks. Category: {profile.caste}
                </div>
                {results.gujcetEngineering.slice(0, 8).map((c, i) => <CollegeCard key={i} item={c} rank={i + 1} />)}
              </Section>
            )}

            {results.jeeMainsColleges.length > 0 && (
              <Section title="NITs, IIITs & Top Private Colleges (JEE Mains)" icon="🔬" color="#38bdf8">
                <div style={{ background: "#0c4a6e22", borderRadius: 8, padding: "8px 14px", marginBottom: 12, fontSize: 13, color: "#38bdf8" }}>
                  JEE Mains Percentile: {profile.jeeMainsPercentile} • Includes NITs, IIITs, DAIICT, Nirma, VIT
                </div>
                {results.jeeMainsColleges.slice(0, 8).map((c, i) => <CollegeCard key={i} item={c} rank={i + 1} />)}
              </Section>
            )}

            {results.iitColleges.length > 0 && (
              <Section title="IITs (JEE Advanced)" icon="🏆" color="#f59e0b">
                <div style={{ background: "#78350f22", borderRadius: 8, padding: "8px 14px", marginBottom: 12, fontSize: 13, color: "#fbbf24" }}>
                  JEE Advanced Rank: {parseInt(profile.jeeAdvancedRank).toLocaleString()} • IIT Gandhinagar is home campus
                </div>
                {results.iitColleges.slice(0, 6).map((c, i) => <CollegeCard key={i} item={c} rank={i + 1} />)}
              </Section>
            )}

            {results.medicalNeet.length > 0 && (
              <Section title="National Medical Colleges (NEET)" icon="🏥" color="#10b981">
                <div style={{ background: "#064e3b22", borderRadius: 8, padding: "8px 14px", marginBottom: 12, fontSize: 13, color: "#34d399" }}>
                  NEET Percentile: {profile.neetPercentile} • Includes AIIMS, JIPMER, top MBBS/BDS
                </div>
                {results.medicalNeet.slice(0, 8).map((c, i) => <CollegeCard key={i} item={c} rank={i + 1} />)}
              </Section>
            )}

            {results.medicalGujcet.length > 0 && (
              <Section title="Gujarat Medical Colleges (Board + GUJCET)" icon="💊" color="#a78bfa">
                <div style={{ background: "#2e1065aa", borderRadius: 8, padding: "8px 14px", marginBottom: 12, fontSize: 13, color: "#c4b5fd" }}>
                  Includes MBBS, BVSc, B.Pharm based on Gujarat Board marks
                </div>
                {results.medicalGujcet.slice(0, 8).map((c, i) => <CollegeCard key={i} item={c} rank={i + 1} />)}
              </Section>
            )}

            {/* Fee & Scholarship Note + Financial Aid */}
            <div style={{ background: "#0f172a", border: "1px solid #334155", borderRadius: 12, padding: "16px 20px", marginTop: 8 }}>
              <div style={{ fontWeight: 700, color: "#fbbf24", marginBottom: 10 }}>💡 Fee & Scholarship Notes</div>
              <div style={{ color: "#94a3b8", fontSize: 14, lineHeight: 1.7, whiteSpace: "pre-line" }}>
                {profile.incomeGroup === "Below 1L" && "• With income below ₹1L, you qualify for full fee waiver at government colleges under SC/ST/OBC scholarships and Post-Matric Scholarship scheme.\n"}
                {(profile.incomeGroup === "1L-3L" || profile.incomeGroup === "Below 1L") && "• Apply for NSP (National Scholarship Portal) & Gujarat Government Scholarship — covers tuition at aided colleges.\n"}
                • Cast Certificate holders (OBC/SC/ST) get reservation seats and reduced fee at Government & GMERS colleges.{"\n"}
                • GUJCET-based admissions: Apply via ACPC Gujarat portal.{"\n"}
                • JEE/NEET admissions: Use JoSAA/CSAB for central counselling.
              </div>
            </div>

            {/* NEW Financial Aid Section */}
            <FinancialAidInfo incomeGroup={profile.incomeGroup} caste={profile.caste} />

            {results.gujcetEngineering.length === 0 && results.jeeMainsColleges.length === 0 && results.iitColleges.length === 0 && results.medicalNeet.length === 0 && results.medicalGujcet.length === 0 && (
              <div style={{ textAlign: "center", padding: 40 }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>📋</div>
                <div style={{ color: "#94a3b8", fontSize: 16 }}>No colleges matched your current score + fee criteria.<br />Try updating your scores or income group.</div>
              </div>
            )}

            <button onClick={() => { setStep(0); setProfile({ name: "", stream: "", boardMarks: "", gujcetScore: "", jeeMainsPercentile: "", jeeAdvancedRank: "", neetPercentile: "", interests: [], incomeGroup: "", caste: "General", incomeCert: null }); setResults(null); }}
              style={{ marginTop: 28, width: "100%", padding: "14px", borderRadius: 10, background: "#1e293b", border: "1px solid #334155", color: "#94a3b8", fontSize: 15, cursor: "pointer", fontWeight: 600 }}>
              🔄 Start New Prediction
            </button>
          </div>
        )}

        {step < 3 && (
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 32, gap: 12 }}>
            {step > 0 && (
              <button onClick={() => setStep(s => s - 1)} style={{ flex: 1, padding: "13px", borderRadius: 10, background: "#0f172a", border: "1.5px solid #334155", color: "#94a3b8", fontSize: 15, cursor: "pointer", fontWeight: 600 }}>
                ← Back
              </button>
            )}
            <button onClick={handleNext} disabled={!canNext} style={{
              flex: 2, padding: "13px", borderRadius: 10,
              background: canNext ? "linear-gradient(135deg,#4f46e5,#7c3aed)" : "#1e293b",
              border: "none", color: canNext ? "#fff" : "#64748b",
              fontSize: 15, cursor: canNext ? "pointer" : "not-allowed", fontWeight: 700,
              boxShadow: canNext ? "0 4px 20px #6366f133" : "none"
            }}>
              {step === 2 ? "🎯 Predict My Career" : "Next →"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
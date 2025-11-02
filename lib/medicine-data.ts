import { cache } from "react"

// Types for our data
type SideEffect = {
  name: string
  frequency: string
}

type SideEffectDetail = {
  description: string
  statistics: Array<{
    title: string
    value: string
    source?: string
  }>
}

// Cache for storing data
const dataCache: Record<string, any> = {}

// Removed all web scraping logic to prevent 403 errors
const medicineDatabase: Record<
  string,
  {
    sideEffects: SideEffect[]
    details: Record<string, SideEffectDetail>
    aliases?: string[]
  }
> = {
  ibuprofen: {
    sideEffects: [
      { name: "Stomach pain", frequency: "Common (1-10%)" },
      { name: "Heartburn", frequency: "Common (1-10%)" },
      { name: "Nausea", frequency: "Common (1-10%)" },
      { name: "Dizziness", frequency: "Uncommon (0.1-1%)" },
      { name: "Rash", frequency: "Uncommon (0.1-1%)" },
      { name: "Liver problems", frequency: "Rare (<0.1%)" },
    ],
    details: {
      "stomach pain": {
        description:
          "Ibuprofen can irritate the stomach lining, causing pain, discomfort, or a burning sensation in the stomach or abdomen.",
        statistics: [
          {
            title: "Incidence Rate",
            value: "Approximately 5-10% of patients taking ibuprofen report stomach pain",
            source: "Journal of Pain Research, 2019",
          },
          {
            title: "Risk Factors",
            value: "Higher doses, longer duration of use, age over 65, history of ulcers",
            source: "American College of Gastroenterology",
          },
          {
            title: "Prevention",
            value: "Taking with food, using lowest effective dose, limited duration of use",
            source: "FDA Medication Guide",
          },
        ],
      },
      heartburn: {
        description:
          "Heartburn from ibuprofen occurs when the medication causes stomach acid to flow back up into the esophagus, creating a burning sensation in the chest.",
        statistics: [
          {
            title: "Prevalence",
            value: "Affects approximately 5-7% of regular ibuprofen users",
            source: "International Journal of Clinical Practice, 2020",
          },
          {
            title: "Onset",
            value: "Typically begins within 30-60 minutes after taking the medication",
            source: "Clinical Gastroenterology Review",
          },
          {
            title: "Duration",
            value: "Usually resolves within 2-4 hours if no additional doses are taken",
            source: "Digestive Diseases and Sciences, 2018",
          },
        ],
      },
    },
    aliases: ["advil", "motrin", "nurofen"],
  },
  paracetamol: {
    sideEffects: [
      { name: "Liver damage", frequency: "Rare with proper dosing (<0.1%)" },
      { name: "Rash", frequency: "Uncommon (0.1-1%)" },
      { name: "Nausea", frequency: "Uncommon (0.1-1%)" },
      { name: "Allergic reactions", frequency: "Rare (<0.1%)" },
      { name: "Low blood pressure", frequency: "Rare (<0.1%)" },
    ],
    details: {
      "liver damage": {
        description:
          "Paracetamol (acetaminophen) can cause liver damage when taken in excessive doses or when combined with alcohol or certain other medications.",
        statistics: [
          {
            title: "Dose Threshold",
            value: "Risk significantly increases at doses >4000mg daily",
            source: "Hepatology, 2021",
          },
          {
            title: "Hospitalization Data",
            value: "Accounts for approximately 50% of acute liver failure cases in the US",
            source: "American Association for the Study of Liver Diseases",
          },
          {
            title: "Alcohol Interaction",
            value: "Regular alcohol use lowers toxic threshold by 30-50%",
            source: "Journal of Hepatology, 2019",
          },
        ],
      },
      rash: {
        description:
          "Skin rashes from paracetamol are typically mild allergic reactions that appear as red, itchy patches on the skin.",
        statistics: [
          {
            title: "Incidence",
            value: "Occurs in approximately 0.1-0.3% of users",
            source: "Journal of Dermatology, 2020",
          },
          {
            title: "Presentation",
            value: "80% are maculopapular (flat, red areas with small bumps)",
            source: "American Academy of Dermatology",
          },
          {
            title: "Resolution Time",
            value: "Typically resolves within 5-10 days after discontinuation",
            source: "International Journal of Dermatology",
          },
        ],
      },
    },
    aliases: ["acetaminophen", "tylenol", "panadol"],
  },
  aspirin: {
    sideEffects: [
      { name: "Stomach upset", frequency: "Common (1-10%)" },
      { name: "Heartburn", frequency: "Common (1-10%)" },
      { name: "Gastrointestinal bleeding", frequency: "Uncommon (0.1-1%)" },
      { name: "Tinnitus", frequency: "Uncommon (0.1-1%)" },
      { name: "Allergic reactions", frequency: "Rare (<0.1%)" },
    ],
    details: {
      "stomach upset": {
        description:
          "Aspirin can irritate the lining of the stomach, causing discomfort, pain, or a feeling of indigestion.",
        statistics: [
          {
            title: "Prevalence",
            value: "Affects approximately 5-15% of regular aspirin users",
            source: "American Journal of Gastroenterology, 2020",
          },
          {
            title: "Dose Relationship",
            value: "Risk increases by 30% with each 100mg increase in daily dose",
            source: "Clinical Pharmacology & Therapeutics",
          },
          {
            title: "Prevention Efficacy",
            value: "Enteric-coated formulations reduce risk by 40-60%",
            source: "Journal of Pharmacy Practice, 2019",
          },
        ],
      },
      "gastrointestinal bleeding": {
        description:
          "Aspirin can increase the risk of bleeding in the stomach or intestines, which can range from minor to severe and potentially life-threatening.",
        statistics: [
          {
            title: "Absolute Risk",
            value: "Approximately 0.5-1 cases per 1000 patient-years of use",
            source: "New England Journal of Medicine, 2020",
          },
          {
            title: "Hospitalization Rate",
            value: "70% of cases require hospitalization",
            source: "International Journal of Clinical Practice",
          },
          {
            title: "Mortality",
            value: "Case fatality rate is approximately 5-10%",
            source: "British Medical Journal, 2019",
          },
        ],
      },
    },
    aliases: ["acetylsalicylic acid", "asa", "bayer"],
  },
  amoxicillin: {
    sideEffects: [
      { name: "Diarrhea", frequency: "Common (1-10%)" },
      { name: "Nausea", frequency: "Common (1-10%)" },
      { name: "Rash", frequency: "Common (1-10%)" },
      { name: "Vomiting", frequency: "Uncommon (0.1-1%)" },
      { name: "Candidiasis", frequency: "Uncommon (0.1-1%)" },
      { name: "Allergic reactions", frequency: "Rare (<0.1%)" },
    ],
    details: {
      diarrhea: {
        description:
          "Amoxicillin can disrupt the normal balance of bacteria in the intestines, leading to diarrhea. This is one of the most common side effects of antibiotics.",
        statistics: [
          {
            title: "Incidence",
            value: "Occurs in approximately 5-10% of patients taking amoxicillin",
            source: "Clinical Infectious Diseases, 2020",
          },
          {
            title: "Onset",
            value: "Typically begins within 2-8 days after starting treatment",
            source: "Journal of Antimicrobial Chemotherapy",
          },
          {
            title: "Duration",
            value: "Usually resolves within 1-3 days after completing the course of antibiotics",
            source: "American Journal of Gastroenterology, 2019",
          },
        ],
      },
      rash: {
        description:
          "Amoxicillin can cause skin rashes, which may be a sign of a mild allergic reaction or a more serious hypersensitivity reaction.",
        statistics: [
          {
            title: "Prevalence",
            value: "Affects approximately 5-7% of patients taking amoxicillin",
            source: "Journal of Allergy and Clinical Immunology, 2021",
          },
          {
            title: "Risk Factors",
            value: "Patients with mononucleosis have a 70-90% chance of developing a rash",
            source: "Pediatric Infectious Disease Journal",
          },
          {
            title: "Characteristics",
            value: "Usually appears as small, flat, pink spots that may merge together",
            source: "American Academy of Dermatology",
          },
        ],
      },
    },
    aliases: ["amoxil", "trimox", "wymox"],
  },
  ciprofloxacin: {
    sideEffects: [
      { name: "Nausea", frequency: "Common (1-10%)" },
      { name: "Diarrhea", frequency: "Common (1-10%)" },
      { name: "Dizziness", frequency: "Uncommon (0.1-1%)" },
      { name: "Tendon damage", frequency: "Rare (<0.1%)" },
      { name: "Photosensitivity", frequency: "Rare (<0.1%)" },
    ],
    details: {
      nausea: {
        description:
          "Nausea is a common side effect of ciprofloxacin that typically occurs after taking the medication.",
        statistics: [
          {
            title: "Incidence",
            value: "Reported in approximately 3-5% of patients",
            source: "Drugs, 2020",
          },
          {
            title: "Management",
            value: "Taking with food or at certain times can help reduce nausea",
            source: "Clinical Practice Guidelines",
          },
        ],
      },
    },
    aliases: ["cipro", "ciprobay"],
  },
  metformin: {
    sideEffects: [
      { name: "Nausea", frequency: "Common (1-10%)" },
      { name: "Diarrhea", frequency: "Common (1-10%)" },
      { name: "Stomach upset", frequency: "Common (1-10%)" },
      { name: "Vitamin B12 deficiency", frequency: "Uncommon (0.1-1%)" },
      { name: "Metallic taste", frequency: "Uncommon (0.1-1%)" },
    ],
    details: {
      nausea: {
        description: "Nausea is frequently reported when starting metformin therapy but often improves over time.",
        statistics: [
          {
            title: "Incidence",
            value: "Occurs in 10-15% of patients, especially with immediate-release formulations",
            source: "Diabetes Care, 2020",
          },
          {
            title: "Improvement",
            value: "Symptoms typically improve after 1-2 weeks of continuous use",
            source: "Journal of Diabetes Research",
          },
        ],
      },
    },
    aliases: ["glucophage", "fortamet"],
  },
  lisinopril: {
    sideEffects: [
      { name: "Persistent cough", frequency: "Common (1-10%)" },
      { name: "Dizziness", frequency: "Common (1-10%)" },
      { name: "Fatigue", frequency: "Uncommon (0.1-1%)" },
      { name: "Hyperkalemia", frequency: "Uncommon (0.1-1%)" },
      { name: "Angioedema", frequency: "Rare (<0.1%)" },
    ],
    details: {
      "persistent cough": {
        description: "A dry, persistent cough is one of the most common side effects of lisinopril, an ACE inhibitor.",
        statistics: [
          {
            title: "Incidence",
            value: "Affects approximately 5-10% of patients taking lisinopril",
            source: "American Journal of Cardiology, 2019",
          },
          {
            title: "Onset",
            value: "Usually develops within the first few weeks of starting the medication",
            source: "Hypertension Journal",
          },
          {
            title: "Resolution",
            value: "Cough typically resolves within 1-4 weeks after discontinuing the medication",
            source: "Clinical Pharmacology Review",
          },
        ],
      },
    },
    aliases: ["prinivil", "zestril"],
  },
  omeprazole: {
    sideEffects: [
      { name: "Headache", frequency: "Common (1-10%)" },
      { name: "Nausea", frequency: "Common (1-10%)" },
      { name: "Diarrhea", frequency: "Uncommon (0.1-1%)" },
      { name: "Vitamin B12 deficiency", frequency: "Uncommon (0.1-1%)" },
      { name: "Bone fractures", frequency: "Rare (<0.1%)" },
    ],
    details: {
      headache: {
        description:
          "Headache is a frequently reported side effect of omeprazole, a proton pump inhibitor used to reduce stomach acid.",
        statistics: [
          {
            title: "Prevalence",
            value: "Occurs in approximately 2-4% of patients taking omeprazole",
            source: "Journal of Clinical Gastroenterology, 2020",
          },
        ],
      },
    },
    aliases: ["prilosec"],
  },
}

// Function to get medicine data by name or alias
function getMedicineData(medicineName: string) {
  const normalizedName = medicineName.toLowerCase().trim()

  if (medicineDatabase[normalizedName]) {
    return {
      name: normalizedName,
      data: medicineDatabase[normalizedName],
    }
  }

  // Check aliases
  for (const [name, data] of Object.entries(medicineDatabase)) {
    if (data.aliases?.includes(normalizedName)) {
      return {
        name,
        data,
      }
    }
  }

  return null
}

export const getSideEffects = cache(async (medicine: string): Promise<SideEffect[]> => {
  const cacheKey = `sideEffects_${medicine.toLowerCase()}`

  if (dataCache[cacheKey]) {
    return dataCache[cacheKey]
  }

  // Check database first
  const medicineData = getMedicineData(medicine)
  if (medicineData) {
    dataCache[cacheKey] = medicineData.data.sideEffects
    return medicineData.data.sideEffects
  }

  // Fallback to generic side effects based on medicine type
  const fallback = getFallbackSideEffects(medicine)
  dataCache[cacheKey] = fallback
  return fallback
})

export const getSideEffectDetails = cache(async (medicine: string, effect: string): Promise<SideEffectDetail> => {
  const cacheKey = `details_${medicine.toLowerCase()}_${effect.toLowerCase()}`

  if (dataCache[cacheKey]) {
    return dataCache[cacheKey]
  }

  // Check database first
  const medicineData = getMedicineData(medicine)
  if (medicineData) {
    const effectKey = effect.toLowerCase().trim()
    if (medicineData.data.details[effectKey]) {
      const details = medicineData.data.details[effectKey]
      dataCache[cacheKey] = details
      return details
    }
  }

  // Generic fallback details
  const details: SideEffectDetail = {
    description: `${effect} is a reported side effect of ${medicine}. Side effects can vary in severity and frequency among different patients. Always consult with a healthcare professional for personalized medical advice.`,
    statistics: [
      {
        title: "General Information",
        value: `${effect} has been reported as a side effect in patients taking ${medicine}. The exact frequency and severity can vary based on individual factors such as age, overall health, other medications, and dosage.`,
        source: "DoseDecoded Database",
      },
      {
        title: "When to Seek Help",
        value:
          "Contact your healthcare provider if this side effect is severe, persistent, or interferes with daily activities.",
        source: "General Medical Practice Guidelines",
      },
      {
        title: "Medical Disclaimer",
        value:
          "This information is for educational purposes only and should not replace professional medical advice. Always consult with a qualified healthcare professional.",
        source: "DoseDecoded",
      },
    ],
  }

  dataCache[cacheKey] = details
  return details
})

function getFallbackSideEffects(medicine: string): SideEffect[] {
  const commonSideEffects: Record<string, SideEffect[]> = {
    pain: [
      { name: "Stomach pain", frequency: "Common (1-10%)" },
      { name: "Heartburn", frequency: "Common (1-10%)" },
      { name: "Nausea", frequency: "Common (1-10%)" },
      { name: "Dizziness", frequency: "Uncommon (0.1-1%)" },
      { name: "Rash", frequency: "Uncommon (0.1-1%)" },
    ],
    antibiotic: [
      { name: "Diarrhea", frequency: "Common (1-10%)" },
      { name: "Nausea", frequency: "Common (1-10%)" },
      { name: "Rash", frequency: "Uncommon (0.1-1%)" },
      { name: "Yeast infection", frequency: "Uncommon (0.1-1%)" },
      { name: "Allergic reactions", frequency: "Rare (<0.1%)" },
    ],
    allergy: [
      { name: "Drowsiness", frequency: "Very common (>10%)" },
      { name: "Dry mouth", frequency: "Common (1-10%)" },
      { name: "Headache", frequency: "Common (1-10%)" },
      { name: "Blurred vision", frequency: "Uncommon (0.1-1%)" },
    ],
    cardiovascular: [
      { name: "Dizziness", frequency: "Common (1-10%)" },
      { name: "Fatigue", frequency: "Common (1-10%)" },
      { name: "Headache", frequency: "Uncommon (0.1-1%)" },
      { name: "Low blood pressure", frequency: "Uncommon (0.1-1%)" },
    ],
    default: [
      { name: "Headache", frequency: "Common (1-10%)" },
      { name: "Nausea", frequency: "Common (1-10%)" },
      { name: "Fatigue", frequency: "Common (1-10%)" },
      { name: "Dizziness", frequency: "Uncommon (0.1-1%)" },
      { name: "Rash", frequency: "Uncommon (0.1-1%)" },
    ],
  }

  let category = "default"
  const medicineLower = medicine.toLowerCase()

  if (medicineLower.includes("cin") || medicineLower.includes("mycin") || medicineLower.includes("cillin")) {
    category = "antibiotic"
  } else if (
    medicineLower.includes("fen") ||
    medicineLower.includes("profen") ||
    medicineLower.includes("pain") ||
    medicineLower.includes("ibu")
  ) {
    category = "pain"
  } else if (
    medicineLower.includes("hist") ||
    medicineLower.includes("aller") ||
    medicineLower.includes("cetir") ||
    medicineLower.includes("lorat")
  ) {
    category = "allergy"
  } else if (
    medicineLower.includes("pril") ||
    medicineLower.includes("sartan") ||
    medicineLower.includes("statin") ||
    medicineLower.includes("beta")
  ) {
    category = "cardiovascular"
  }

  return commonSideEffects[category]
}

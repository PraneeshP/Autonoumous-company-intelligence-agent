import { IndustryRecord } from '../types';

// A representative subset of the provided CSV data to be used by the AI for classification mapping
export const INDUSTRY_DATASET: IndustryRecord[] = [
  { sub_industry: "(HVAC) Heating Contractors & Consultants", industry: "Construction & Engineering", sector: "Construction & Materials", sic_code: "43220", sic_description: "Plumbing, heat and air-conditioning installation" },
  { sub_industry: "Accounting Software", industry: "Software Development & Services", sector: "Information Technology", sic_code: "62012", sic_description: "Business and domestic software development" },
  { sub_industry: "Aerospace", industry: "Aerospace & Defense", sector: "Manufacturing & Industrials", sic_code: "30300", sic_description: "Manufacture of air and spacecraft and related machinery" },
  { sub_industry: "Artificial Intelligence", industry: "AI Development", sector: "Information Technology", sic_code: "62012", sic_description: "Business and domestic software development" },
  { sub_industry: "Automotive & Motor Retail", industry: "Automobiles", sector: "Automotive", sic_code: "45111", sic_description: "Sale of new cars and light motor vehicles" },
  { sub_industry: "Banks & Financial Institutions", industry: "Banks", sector: "Financial Services", sic_code: "64191", sic_description: "Banks" },
  { sub_industry: "Biotechnology", industry: "Pharmaceuticals & Biotechnology", sector: "Pharmaceuticals & Biotechnology", sic_code: "72110", sic_description: "Research and experimental development on biotechnology" },
  { sub_industry: "Blockchain Services", industry: "Blockchain Services", sector: "Information Technology", sic_code: "62090", sic_description: "Other information technology service activities" },
  { sub_industry: "Chemical Manufacturers", industry: "Chemical Products & Chemicals", sector: "Construction & Materials", sic_code: "20130", sic_description: "Manufacture of other inorganic basic chemicals" },
  { sub_industry: "Computer & Network Security", industry: "Information Technology (IT)", sector: "Information Technology", sic_code: "62020", sic_description: "Information technology consultancy activities" },
  { sub_industry: "Cyber Security", industry: "Information Technology (IT)", sector: "Information Technology", sic_code: "62020", sic_description: "Information technology consultancy activities" },
  { sub_industry: "Data Analytics", industry: "Data Analytics", sector: "Information Technology", sic_code: "62020", sic_description: "Information technology consultancy activities" },
  { sub_industry: "E-commerce", industry: "E-commerce", sector: "Information Technology", sic_code: "47910", sic_description: "Retail sale via mail order houses or via Internet" },
  { sub_industry: "Education Services", industry: "Education Services", sector: "Education", sic_code: "85600", sic_description: "Educational support services" },
  { sub_industry: "Fin Tech", industry: "Fintech", sector: "Financial Services", sic_code: "62090", sic_description: "Other information technology service activities" },
  { sub_industry: "Food Delivery", industry: "Food Delivery & Service", sector: "Consumer Goods & Services", sic_code: "56103", sic_description: "Take-away food shops and mobile food stands" },
  { sub_industry: "Health Care Information Technology", industry: "Healthcare IT", sector: "Healthcare", sic_code: "62090", sic_description: "Other information technology service activities" },
  { sub_industry: "Insurance", industry: "Insurance", sector: "Financial Services", sic_code: "65120", sic_description: "Non-life insurance" },
  { sub_industry: "Legal Services", industry: "Legal Services", sector: "Professional Services", sic_code: "69102", sic_description: "Solicitors" },
  { sub_industry: "Logistics service", industry: "Logistics & Transportation", sector: "Transportation & Logistics", sic_code: "52290", sic_description: "Other transportation support activities" },
  { sub_industry: "Management Consulting", industry: "Consulting Services", sector: "Professional Services", sic_code: "70229", sic_description: "Management consultancy activities other than financial management" },
  { sub_industry: "Marketing & Advertising", industry: "Marketing & Advertising", sector: "Marketing & Advertising", sic_code: "73110", sic_description: "Advertising agencies" },
  { sub_industry: "Medical Devices", industry: "Medical Devices & Services", sector: "Healthcare", sic_code: "32500", sic_description: "Manufacture of medical and dental instruments and supplies" },
  { sub_industry: "Pharmaceutical Manufacturers", industry: "Pharmaceuticals & Biotechnology", sector: "Manufacturing & Industrials", sic_code: "21200", sic_description: "Manufacture of pharmaceutical preparations" },
  { sub_industry: "Real Estate Agencies", industry: "Property Rental & Real Estate Services", sector: "Real Estate", sic_code: "68310", sic_description: "Real estate agencies" },
  { sub_industry: "Renewable Energy", industry: "Renewable Energy", sector: "Utilities & Energy", sic_code: "35110", sic_description: "Production of electricity" },
  { sub_industry: "SaaS", industry: "Software Development & Services", sector: "Information Technology", sic_code: "62090", sic_description: "Other information technology service activities" },
  { sub_industry: "Telecommunication Services", industry: "Telecommunication Services & Engineering", sector: "Telecommunications", sic_code: "61900", sic_description: "Other telecommunications activities" },
  { sub_industry: "Web Hosting", industry: "Online & Digital Services", sector: "Information Technology", sic_code: "63110", sic_description: "Data processing, hosting and related activities" }
];

// Sample domains from the input list for autocomplete/suggestion
export const SAMPLE_DOMAINS = [
  "12d.co.uk", "2mghealthcare.com", "a-plustech.com", "acassure.com", "adoptech.co.uk",
  "aiverz.co.uk", "akrup.com", "alvao.com", "anekanta.co.uk", "apvike.com",
  "aristi.co.uk", "arkksolutions.com", "assuredprivacy.co.uk", "atex-inspection.com",
  "atomosadmin.co.uk", "attomus.com", "ayadata.ai", "bitwisegroup.com", "bluecubesecurity.com",
  "bridgeandshield.com", "businessdispatch.co.uk", "c-kore.com", "capito.co.uk",
  "clearcutcyber.com", "cloudthat.com", "cobuilder.com", "codasecurity.co.uk",
  "cognidox.com", "complyguru.com", "cyberarch.co.uk", "cyberds.co.uk", "cybergroot.com",
  "cyberhash.com", "cybersecurity4you.co.uk", "datanet.co.uk", "decisionfocus.com",
  "defensity.co.uk", "digitalthreat.co.uk", "drooms.com", "dunedinit.co.uk",
  "firesand.co.uk", "foxitsm.com", "gdpr123.com", "hicomply.com", "ideagen.com",
  "isms.online", "itgovernance.co.uk", "jomo247.com", "kudos-software.co.uk",
  "kycscoring.co.uk", "ldra.com", "meta.com", "google.com", "microsoft.com"
];

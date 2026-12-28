/* Reviewed declarative criteria. */
window.PathwayCriteria = {
  "version": "20261228-hcc-rupture1",
  "scope": "Reviewed decision criteria including acute and prior rupture in HCC.",
  "entries": {
    "hcc/diagnosis/diagnosis": {
      "title": "Diagnosis",
      "items": [
        "HCC is established by qualifying LR-5 imaging in an eligible at-risk liver or by pathology.",
        "LR-3, LR-4, LR-M and inadequate imaging require their corresponding diagnostic assessment before this pathway can proceed."
      ],
      "question_sha256": "38e75b9ff4a31e092819ab36c96541881942cd1403c7e410d30f9b6bd9042460",
      "refs": [
        "H-policy",
        "H-aasld"
      ]
    },
    "hcc/curative-route/spread": {
      "title": "Invasion, spread and rupture",
      "items": [
        "Standard assessment requires exclusion of macrovascular invasion and extrahepatic spread. Prior involvement requires separate review.",
        "Suspected bleeding from ruptured HCC requires immediate resuscitation and urgent interventional radiology and HPB surgical assessment. Do not wait for tumor board.",
        "After hemostasis, restage including the peritoneum. Rupture alone does not establish metastasis. Reassess for safe complete resection and refer early for individual transplant evaluation."
      ],
      "question_sha256": "b09af9c079c2823f14cb1a4a537263b3af0a22470292bc1e09f10ea2de76801a",
      "refs": [
        "N-hcc",
        "H-afef",
        "H-38627031"
      ]
    },
    "hcc/curative-route/operation": {
      "title": "Curative treatment",
      "items": [
        "Resection is favored by limited burden, compensated liver, no clinically significant portal hypertension and adequate remnant. Early HCC with decompensation or significant portal hypertension may favor transplant."
      ],
      "question_sha256": "bb1340bdb36f5013178beed1cb6f556a027586f53fa0e207692a1f4e492ea8be",
      "refs": [
        "H-policy",
        "H-aasld"
      ]
    },
    "hcc/allocation/burden": {
      "title": "Tumor burden",
      "items": [
        "Use the confirmed pretreatment lesion count and sizes, not just the treated scan."
      ],
      "question_sha256": "bac7390c21fa09254af3ca8e11ac2f5d5efd21716be76ec055d55023bda0a906",
      "refs": [
        "H-milan",
        "H-policy",
        "H-merits"
      ]
    },
    "hcc/allocation/afp": {
      "title": "AFP",
      "items": [
        "If AFP has never exceeded 1,000 ng/mL: current AFP ≤1,000. If it ever exceeded 1,000: treatment must reduce AFP to <500 and it must remain <500."
      ],
      "question_sha256": "7d8fc25f95335386df90b376eb9137ac05ff71c58071cdc6b4dc9a110d211d20",
      "refs": [
        "H-policy"
      ]
    },
    "hcc/allocation/spread": {
      "title": "Invasion, spread and rupture",
      "items": [
        "Standard assessment requires exclusion of macrovascular invasion and extrahepatic spread. Prior involvement requires separate review.",
        "Suspected bleeding from ruptured HCC requires immediate resuscitation and urgent interventional radiology and HPB surgical assessment. Do not wait for tumor board.",
        "After hemostasis, restage including the peritoneum. Rupture alone does not establish metastasis. NLRB guidance allows individual consideration in selected cases with at least 12 months of stability after rupture. Listing and points are separate decisions."
      ],
      "question_sha256": "43ae8b29e51b66a3f005a3389b04b0ebf120efb19eb17701c883c736c004f872",
      "refs": [
        "H-policy",
        "N-hcc",
        "H-afef",
        "H-38627031"
      ]
    },
    "hcc/treatment/response": {
      "title": "Tumor response",
      "items": [
        "After downstaging, viable tumor burden must meet the applicable exception size criteria; complete response is assessed from viable enhancement, not the size of the treated cavity.",
        "Residual disease above the limits, equivocal response, or new invasion/metastasis requires reassessment and another treatment or review route."
      ],
      "question_sha256": "39f2ba57133db584adb6070f3982fce61cb60ce78027f3fe3d810f98660348aa",
      "refs": [
        "H-policy",
        "H-aasld"
      ]
    },
    "hcc/treatment/afp": {
      "title": "AFP response",
      "items": [
        "If AFP has never exceeded 1,000 ng/mL: current AFP ≤1,000. If it ever exceeded 1,000: treatment must reduce AFP to <500 and it must remain <500."
      ],
      "question_sha256": "8f4dc8ca3d797c7e27105eefad1acb017f5c82286c120227b1c54c6b79633f3b",
      "refs": [
        "H-policy"
      ]
    },
    "hcc/treatment/reserve": {
      "title": "Liver reserve / safety",
      "items": [
        "Liver function, treatment-related decompensation and procedure safety must permit the proposed treatment. Resolve significant toxicity before another treatment or transplantation."
      ],
      "question_sha256": "2d73d42ff4c42e659222802d6a44f260106e954f97404cace495e47af5c5060f",
      "refs": [
        "H-aasld"
      ]
    },
    "hcc/listing/exception": {
      "title": "Exception criteria",
      "items": [
        "The applicable exception criteria must be met and the supporting evidence complete before submission.",
        "Baseline/response imaging, qualifying lesions, AFP history, chest staging and resection assessment. Adults retain calculated MELD initially and at first extension; later eligible extensions use MMaT−3."
      ],
      "question_sha256": "4fa34aac87f2f2c4869301238b696e462138c413b7eddd65744dc67ed3f444e8",
      "refs": [
        "H-policy"
      ]
    },
    "hcc/listing/fitness": {
      "title": "Selection / safety reviews",
      "items": [
        "Clinical transplant selection and treatment-safety reviews must be complete.",
        "Include cardiopulmonary, infectious, functional and psychosocial suitability; any prior ICI exposure needs a specific rejection-risk plan."
      ],
      "question_sha256": "7c38a0fe344e304be07c319a08b17945acf05dde4b7321f025463483d974dbfb",
      "refs": [
        "H-aasld",
        "N-hcc"
      ]
    },
    "hcc/waitlist/control": {
      "title": "Tumor / AFP control",
      "items": [
        "Current imaging and AFP must support continued exception eligibility. After complete response, retain the original qualifying tumor history.",
        "Equivocal enhancement, an unexplained AFP change or disease outside renewal criteria requires reassessment."
      ],
      "question_sha256": "c5e7e88e440bfd3efdb6dfa7e176b179924cedc406bcfccb070eb81ed37ad55c",
      "refs": [
        "H-policy",
        "H-aasld"
      ]
    },
    "hcc/waitlist/fitness": {
      "title": "Ongoing suitability",
      "items": [
        "Cardiopulmonary, infectious, functional and psychosocial suitability must remain acceptable while waiting. A new contraindication requires transplant-team review."
      ],
      "question_sha256": "4f74070ced3ac4c8ad5bb2cec22cd4eadc5ab186f0303a2ed4093602628e01eb",
      "refs": [
        "H-aasld"
      ]
    },
    "hcc/after-transplant/plan": {
      "title": "Follow-up plan",
      "items": [
        "Explant pathology must be reviewed and a recurrence-surveillance plan assigned.",
        "Review explant viable burden and vascular invasion; arrange abdominal/chest surveillance. The HCC exception explant report is due within 60 days. Surveillance intervals are individualized."
      ],
      "question_sha256": "944dccb19f16bfa0bcbb2014b0e47b5496eccd292dcbdf019a8285aff21ba0e6",
      "refs": [
        "H-aasld",
        "H-policy"
      ]
    },
    "pcca/localize/origin": {
      "title": "Tumor origin",
      "items": [
        "The primary tumor must arise in the perihilar bile duct. An intrahepatic or distal primary follows its own disease pathway."
      ],
      "question_sha256": "b16bc0afe510c030ec3814c7f56e5d0a8600ef318050006d61737b0d510aa313",
      "refs": [
        "C-aasld"
      ]
    },
    "pcca/localize/review": {
      "title": "Transplant review before biopsy",
      "items": [
        "The transplant team must review the transplant option before primary-tumor sampling. The intended treatment determines whether and how tissue is obtained."
      ],
      "question_sha256": "9b9c132ed5352dfb46e4a1469c04c363a5dc4fc62505df48dda3f7fa6ac4dfd4",
      "refs": [
        "P-policy",
        "P-cohort"
      ]
    },
    "pcca/diagnosis/diagnosis": {
      "title": "Diagnostic criteria",
      "items": [
        "A malignant-appearing hilar stricture plus at least one accepted criterion is required: malignant biopsy/cytology, CA 19-9 >100 U/mL without cholangitis, aneuploidy, or a hilar mass <3 cm in radial diameter."
      ],
      "question_sha256": "a360df7b4b94fa46e31d3a061264b8afe3e3ff7771251525c21f3bcd95254f35",
      "refs": [
        "P-policy",
        "P-cohort"
      ],
      "suppressHelp": true
    },
    "pcca/diagnosis/biopsy": {
      "title": "Transperitoneal primary biopsy",
      "items": [
        "No transperitoneal aspiration or biopsy of the primary tumor. Prior primary-tumor sampling by a transperitoneal route requires transplant-program review before proceeding."
      ],
      "question_sha256": "9dc934aa5cb741162fb88aa627e83096b877d9d47a373313a36ccc3a19a927d6",
      "refs": [
        "P-policy",
        "P-cohort"
      ]
    },
    "pcca/phenotype/size": {
      "title": "Radial mass size",
      "items": [
        "No discrete mass, or a single mass <3 cm in radial diameter."
      ],
      "question_sha256": "d4b5f4e1e9751a913f1caf8e6fd8d7d624b3ea41de0962cf89fb0f8b10456980",
      "refs": [
        "P-policy",
        "P-cohort"
      ]
    },
    "pcca/phenotype/unresectable": {
      "title": "Resectability",
      "items": [
        "The tumor must be unresectable because of anatomy or underlying liver disease."
      ],
      "question_sha256": "4fa1513564fc8acd57a872b6b7dd26d34bf9da19d435700155b01fd5b5714c34",
      "refs": [
        "P-policy",
        "P-cohort"
      ]
    },
    "pcca/phenotype/spread": {
      "title": "Nodes / metastases",
      "items": [
        "No regional nodal metastases and no intrahepatic, extrahepatic or peritoneal metastases."
      ],
      "question_sha256": "2158ac1f582fbf3a84affdeb01be62dfa1c6d973518773e9e73494ee155bd787",
      "refs": [
        "P-policy",
        "P-cohort"
      ]
    },
    "pcca/phenotype/diagnosis": {
      "title": "Diagnosis / biopsy history",
      "items": [
        "The accepted hilar diagnostic criteria must be met, with no transperitoneal primary-tumor biopsy."
      ],
      "question_sha256": "9f18546535103cfa4cefb271121fe05d4e12e05838f299f2c7eaeba04c76f30c",
      "refs": [
        "P-policy",
        "P-cohort"
      ]
    },
    "pcca/neoadjuvant/protocol": {
      "title": "Protocol treatment",
      "items": [
        "Treatment must follow the center’s approved written protocol; its required milestones must be completed before advancing."
      ],
      "question_sha256": "e7daf736b3c57aa7bdff6502acfb189c4182adc6bea076207348245fdc36f898",
      "refs": [
        "P-policy",
        "P-cohort"
      ]
    },
    "pcca/neoadjuvant/status": {
      "title": "Disease / clinical status",
      "items": [
        "No metastatic progression; biliary drainage must be adequate and infection and treatment toxicity controlled.",
        "Cholangitis, significant toxicity or incomplete recovery requires treatment and reassessment before proceeding."
      ],
      "question_sha256": "1ede5ec23eacfdbc2ab5835ebfca96a7377ef268301c94f2e20cac7ef39a12fb",
      "refs": [
        "P-policy",
        "P-cohort"
      ]
    },
    "pcca/staging/stage": {
      "title": "Operative staging",
      "items": [
        "Operative staging after neoadjuvant therapy must show no regional nodal, intrahepatic or peritoneal metastases.",
        "Incomplete staging or indeterminate pathology must be resolved before transplantation."
      ],
      "question_sha256": "0e8e7074dd2eeb7e8ff480a69ed583dbaac23ba9ca268ec5f56d4f97a4c1d757",
      "refs": [
        "P-policy",
        "P-cohort"
      ]
    },
    "pcca/staging/ready": {
      "title": "Transplant readiness",
      "items": [
        "Interval imaging must agree with the staging findings. Required protocol milestones and clinical fitness must be confirmed, with active infection and toxicity resolved."
      ],
      "question_sha256": "159bc883af1bcbced8fc1c0afda7ce30cba34d68536b88339a8cafe534ee4867",
      "refs": [
        "P-policy",
        "P-cohort"
      ]
    },
    "pcca/listing/evidence": {
      "title": "Exception evidence",
      "items": [
        "Diagnostic and approved-protocol evidence must be complete. Chest/abdomen imaging: within 90 days for the initial request; within 30 days for extension."
      ],
      "question_sha256": "c26e937143653097e7d8aa8b952f63eb4b1aef895b71c0ebebae62a09ddf9778",
      "refs": [
        "P-policy",
        "P-cohort"
      ]
    },
    "pcca/listing/ready": {
      "title": "Final readiness",
      "items": [
        "No metastatic disease at operative staging or on interval assessment; protocol requirements completed and clinical transplant fitness confirmed.",
        "A new suspicious finding or incomplete assessment must be resolved before proceeding."
      ],
      "question_sha256": "753e8651d7210f1287c804d55f51e0f7364fbb98753779d6d1d4d2cbb58657aa",
      "refs": [
        "P-policy",
        "P-cohort"
      ]
    },
    "pcca/follow-up/plan": {
      "title": "Follow-up plan",
      "items": [
        "Review the transplant specimen and establish the oncology/transplant follow-up plan.",
        "Review residual disease, nodes and margins. Agree recurrence surveillance jointly with oncology and transplantation; there is no universal OPTN surveillance regimen."
      ],
      "question_sha256": "c7af36c159b42fb26cc5bd9d4ed19257d98ed8507ca5fb3fb02e8fe6cd42d347",
      "refs": [
        "P-policy",
        "P-cohort"
      ]
    },
    "icca/diagnosis/histology": {
      "title": "Histology",
      "items": [
        "Expert pathology must establish iCCA or mixed HCC–iCCA and exclude another primary or metastatic cancer."
      ],
      "question_sha256": "13ef9a5ef030ac9db6ed09699fbb0c21c961e014a6f0fb7112171a8245c35af8",
      "refs": [
        "N-icca",
        "C-aasld"
      ]
    },
    "icca/diagnosis/extent": {
      "title": "Disease mapping",
      "items": [
        "Document the number, size and location of all liver lesions and complete regional-node and distant-metastasis staging before assigning a transplant route."
      ],
      "question_sha256": "26fe2c64c9b6cee51f758183fcfc275d96ee7971d9bf9fbd2ddd76a440b76851",
      "refs": [
        "N-icca",
        "I-cohort"
      ]
    },
    "icca/phenotype/focality": {
      "title": "Malignant nodule count",
      "items": [
        "The guidance-supported exception route requires a solitary iCCA or mixed HCC–iCCA. A confirmed satellite or second iCCA nodule does not meet that criterion.",
        "Resolve indeterminate additional nodules rather than assuming they are iCCA metastases."
      ],
      "question_sha256": "29930a5aa7a73b5aa10c5b72b95e7b14d11429a3b6788abef29fff90cc6ff4ac",
      "refs": [
        "N-icca",
        "I-focality",
        "I-satellites"
      ]
    },
    "icca/phenotype/profile": {
      "title": "Size / liver / resectability",
      "items": [
        "For the described NLRB route: tumor ≤3 cm, underlying cirrhosis, and no safe complete resection."
      ],
      "question_sha256": "c56d46de2e0ad3798f8dfc154b5fb06e5779b1490abbfbdc5a3f600fa45e9159",
      "refs": [
        "N-icca",
        "I-cohort"
      ]
    },
    "icca/phenotype/spread": {
      "title": "Extrahepatic disease",
      "items": [
        "Staging must show no extrahepatic disease before proceeding under this exception route."
      ],
      "question_sha256": "2894331c2115bf805662711f9f4d4af64e74541a61aa31108753a057175443da",
      "refs": [
        "N-icca"
      ]
    },
    "icca/phenotype/program": {
      "title": "Program acceptance",
      "items": [
        "The local transplant program must accept continued evaluation under its applicable protocol. Meeting tumor criteria alone does not establish program acceptance."
      ],
      "question_sha256": "c2ea603a181ef726bf501e89ef6a60cb7c71aa9f9fca1e731a7b1bce8d97bb35",
      "refs": [
        "N-icca",
        "I-cohort"
      ]
    },
    "icca/therapy/control": {
      "title": "Tumor response",
      "items": [
        "During qualifying treatment and observation: solitary tumor ≤3 cm, no new malignant lesions and no extrahepatic disease.",
        "Growth beyond these limits or a new malignant site requires reassessment; an unclear response must be resolved."
      ],
      "question_sha256": "cbeec1a51e7f23c8059757ee475afa9ee9635366a7199c333091d6f265c67fd7",
      "refs": [
        "N-icca"
      ]
    },
    "icca/therapy/safe": {
      "title": "Treatment safety",
      "items": [
        "Liver function and treatment toxicity must permit the proposed treatment and transplant plan. Significant toxicity or unresolved transplant-safety concerns require review."
      ],
      "question_sha256": "0aaef6dffd4adf15f745feec1ded12c068dde82cad1345c048f5ceb9302249c7",
      "refs": [
        "N-icca",
        "C-aasld"
      ]
    },
    "icca/stability/duration": {
      "title": "Stability duration",
      "items": [
        "Complete the qualifying 6-month stability period before the exception request.",
        "Guidance specifies 6 months from diagnosis or last treatment. The team must establish the applicable start; a good early response is not the full interval."
      ],
      "question_sha256": "a8d79ffef25ec687c99108691cd7b3d7e9e6c34d922c6a8bdbd1680f9731b6e0",
      "refs": [
        "N-icca"
      ]
    },
    "icca/stability/disease": {
      "title": "Disease during observation",
      "items": [
        "Throughout the qualifying period, the tumor remains solitary and ≤3 cm, without new malignant lesions or extrahepatic disease."
      ],
      "question_sha256": "1c1094b96d20289fad5d555d99e2ff9985750702bd16569032e71b982c13c155",
      "refs": [
        "N-icca"
      ]
    },
    "icca/review/criteria": {
      "title": "Exception criteria",
      "items": [
        "Confirm biopsy, cirrhosis, unresectability, solitary ≤3 cm disease and ≥6 months stability. Extensions require imaging every 3 months with continuing control."
      ],
      "question_sha256": "a4663d152dbf205f865c427e122ac73f0afeaea8822d15f2347f00fc514afee5",
      "refs": [
        "N-icca",
        "I-cohort"
      ]
    },
    "icca/follow-up/plan": {
      "title": "Care plan / follow-up",
      "items": [
        "Reconfirm disease control, fitness and informed consent. Review explant findings and agree oncology/transplant surveillance; selected cohort evidence does not establish a universal interval."
      ],
      "question_sha256": "2a83bdeef7a11fb16c9a6e1f49cb86cddd062e6936e307d50c5e7865b49789a3",
      "refs": [
        "N-icca",
        "I-cohort"
      ]
    },
    "crlm/map-disease/primary": {
      "title": "Diagnosis / liver mapping",
      "items": [
        "Pathology must confirm colorectal adenocarcinoma; pretreatment and current hepatic tumor burden must be mapped.",
        "Use primary pathology, pretreatment liver imaging and current liver/chest/abdomen/pelvis staging."
      ],
      "question_sha256": "6e8dba4b44da7d27186d17a6231e507e164c7159e23f74fd3d7c06a47ba7e2ef",
      "refs": [
        "N-crlm",
        "C-transmet"
      ]
    },
    "crlm/map-disease/spread": {
      "title": "Extrahepatic / primary recurrence",
      "items": [
        "The NLRB route requires no extrahepatic disease after primary resection and no local primary recurrence. Nodes outside the primary regional resection field are excluded.",
        "Resolve indeterminate sites before concluding that disease is confined to the liver."
      ],
      "question_sha256": "f373de08a94576d61bd38063b3a286ba80b00ee9fce13b45ed381323e6652bd3",
      "refs": [
        "N-crlm"
      ]
    },
    "crlm/biology/molecular": {
      "title": "BRAF / MSI / MMR",
      "items": [
        "The described NLRB exception route requires BRAF wild type and microsatellite-stable disease. BRAF-mutant or MSI-H/dMMR disease requires a different treatment or review route."
      ],
      "question_sha256": "1a4acb8370625bd0db6c8e7ba2cafc251ef7a02f195aca860bd66d5aee2e6c7d",
      "refs": [
        "N-crlm",
        "C-consensus"
      ]
    },
    "crlm/biology/cea": {
      "title": "CEA",
      "items": [
        "Initial NLRB request: CEA ≤80 µg/L. Extension: CEA <80 µg/L. µg/L and ng/mL have the same numeric value."
      ],
      "question_sha256": "4dbf2f5c760bd65737170550f37030a1d3e7d0e7f9debd98ad8ef24843ef50c7",
      "refs": [
        "N-crlm"
      ]
    },
    "crlm/biology/size": {
      "title": "Pretreatment lesion size",
      "items": [
        "No liver lesion >10 cm before treatment for the described NLRB exception route."
      ],
      "question_sha256": "0c210c082d8b25a331304d9c0b6b30808a7a4945ffa1019dc9f65569284c66e8",
      "refs": [
        "N-crlm"
      ]
    },
    "crlm/unresectability/clearance": {
      "title": "Resection / ablation feasibility",
      "items": [
        "Transplant evaluation requires unresectability confirmed by an expert liver team after considering resection, ablation and combined or staged strategies.",
        "If all disease can be safely cleared by resection or ablation, assess that curative approach first. Scars or disappearing lesions require viability and original-site review."
      ],
      "question_sha256": "59cec44f044ea33dcd4f5a92a57f5cc9ba926dec320a58ffcb8ea63fbaf4e038",
      "refs": [
        "C-consensus",
        "C-transmet"
      ]
    },
    "crlm/control/response": {
      "title": "Tumor response",
      "items": [
        "Stable or regressing disease during treatment, without new extrahepatic disease. Progression or a new malignant lesion requires reassessment."
      ],
      "question_sha256": "ff42991cb3d11ca7852c81cd8c5cbb6c9a80d5e711dfa95c490ba0b0ca720b29",
      "refs": [
        "N-crlm",
        "C-transmet"
      ]
    },
    "crlm/control/duration": {
      "title": "Control duration",
      "items": [
        "At least 6 months of stability or regression during systemic and/or locoregional therapy before the exception request."
      ],
      "question_sha256": "5db9a3bf2061a270e646014395be376f085a013f537475850c01d6af864ef1db",
      "refs": [
        "N-crlm"
      ]
    },
    "crlm/control/unresectable": {
      "title": "Resectability after treatment",
      "items": [
        "Liver disease must remain unsuitable for safe curative resection or ablation after response. Reassess resectability when treatment reduces burden."
      ],
      "question_sha256": "32cf6fad49e5924047cdf2c9924c3dbea97a8c8bcf4a3a8b4a612efcab69ba99",
      "refs": [
        "C-consensus"
      ]
    },
    "crlm/clocks/primary": {
      "title": "Primary R0 / no recurrence",
      "items": [
        "The colorectal primary must be resected with negative margins (R0), without local recurrence.",
        "Confirm negative margins and colonoscopy excluding recurrence within 12 months before the request."
      ],
      "question_sha256": "14f17360481fcfb93510c474ce81aa1ff2a4ac7b226052860f73607bb3e53548",
      "refs": [
        "N-crlm"
      ]
    },
    "crlm/clocks/interval": {
      "title": "Time since CRLM diagnosis",
      "items": [
        "At least 12 months from CRLM diagnosis to the initial MELD-exception request."
      ],
      "question_sha256": "3326374e0841c4dedc763a4f5834189e082e56abfa248701802b334286b6b6a4",
      "refs": [
        "N-crlm"
      ]
    },
    "crlm/clocks/synchronous": {
      "title": "Synchronous treatment sequence",
      "items": [
        "For synchronous disease, the additional sequencing and timing requirements below apply. They do not apply to metachronous disease."
      ],
      "question_sha256": "61235c8d3946525c17bddfaa2ce48ebd49d8b38df9c0504e6e79441ee447c05c",
      "refs": [
        "N-crlm"
      ]
    },
    "crlm/restaging/stage": {
      "title": "Restaging",
      "items": [
        "Restaging must confirm liver-only disease and no local primary recurrence. Resolve equivocal PET findings or other suspicious lesions before proceeding."
      ],
      "question_sha256": "44bbf2dea8451ae008b01de7800d6df1213835ecb9c7ddfa583e17fb77695e39",
      "refs": [
        "N-crlm"
      ]
    },
    "crlm/restaging/timing": {
      "title": "Study timing",
      "items": [
        "CT/MRI chest, abdomen and pelvis AND PET within 1 month of the initial request. Guidance specifies PET after ≥4 weeks off chemotherapy; coordinate any pause with oncology. ctDNA does not substitute."
      ],
      "question_sha256": "7277928bcb1471d3dbe435543b4fd494dc35a8716c1c78e074fe7c2644e68114",
      "refs": [
        "N-crlm"
      ]
    },
    "crlm/restaging/control": {
      "title": "Tumor / CEA control",
      "items": [
        "Maintain qualifying tumor control without new extrahepatic disease. CEA must meet the request-specific criterion: ≤80 µg/L initially and <80 µg/L for extension."
      ],
      "question_sha256": "8dce9de3bb98ba91baed222d56ecea63d8609f802749c6adf223676ea1baa708",
      "refs": [
        "N-crlm",
        "C-transmet"
      ]
    },
    "crlm/review/criteria": {
      "title": "Exception criteria",
      "items": [
        "Confirm the initial selection evidence. For renewal: CT/MRI chest/abdomen/pelvis and CEA every 3 months, no progression or extrahepatic disease, and CEA <80 µg/L."
      ],
      "question_sha256": "f7fc64b81c85118dd8910547dc885f58b57825abb49e3257d060ca48fba11860",
      "refs": [
        "N-crlm",
        "C-transmet"
      ]
    },
    "crlm/transplant/plan": {
      "title": "Care plan / follow-up",
      "items": [
        "Recheck disease control, fitness and consent, and whether resection or ablation can now treat all liver disease. Agree recurrence surveillance and postoperative oncology care."
      ],
      "question_sha256": "a20e4eddeec0b32ae561430a710a1ac922a65450804bf43dc14aacc59f3b1bac",
      "refs": [
        "N-crlm",
        "C-transmet"
      ]
    },
    "nelm/biology/grade": {
      "title": "Differentiation / grade",
      "items": [
        "Well-differentiated G1 or G2 NET, with Ki-67 <20% and mitotic rate <20 per 10 HPF for the guidance-supported exception route. Resolve discordant primary and liver pathology."
      ],
      "question_sha256": "9f4a98461633e2c424acbc65f8a6c8e9befe28c9fe4bfbf497a2b6ed86beb209",
      "refs": [
        "N-net",
        "NET-milan"
      ],
      "suppressHelp": true
    },
    "nelm/biology/primary": {
      "title": "GEP primary / portal drainage",
      "items": [
        "A gastroenteropancreatic primary with portal-system drainage is required. Lower rectal, esophageal, pulmonary, adrenal and thyroid primaries do not meet these exception criteria."
      ],
      "question_sha256": "2cbe84b4cface1359f627f7413bc7ce8a418b2b095fad88d38f4eacf5b9a5c3c",
      "refs": [
        "N-net"
      ],
      "suppressHelp": true
    },
    "nelm/distribution/primary": {
      "title": "Primary tumor and liver resectability",
      "items": [
        "The primary tumor must be resected.",
        "Liver metastases must remain unresectable after expert review; if complete resection or ablation is feasible, assess that option first.",
        "Before a MELD-exception request, at least 6 months without recurrence after primary and eligible extrahepatic-disease resection is required."
      ],
      "question_sha256": "9c77d58d2047f72b67a9f7088f83c8e62bcdaa56c3480deba52374e079ae189a",
      "refs": [
        "N-net"
      ],
      "condition": "The primary tumor is resected and liver metastases remain unresectable."
    },
    "nelm/distribution/spread": {
      "title": "Extrahepatic disease: transplant requirements",
      "items": [],
      "question_sha256": "e8bb89b9addf05a21b9af00a53c191902a54381fee6e5dc64e29b8d5543ab5b3",
      "refs": [
        "N-net"
      ],
      "suppressHelp": true
    },
    "nelm/options/strategy": {
      "title": "Treatment strategy",
      "items": [
        "An expert NET/liver team must determine that transplantation may offer benefit over feasible nontransplant options.",
        "Complete resection or ablation must be unsuitable for the transplant route; compare expected benefit, toxicity and durability of the remaining options."
      ],
      "question_sha256": "42d19069e6fe8905612a2c600f39becf6ca6ddc7e181e777b98a3feb52171fcc",
      "refs": [
        "N-net",
        "NET-milan"
      ]
    },
    "nelm/exposure/safety": {
      "title": "Organ function / toxicity",
      "items": [
        "Hepatic, renal and marrow reserve must support the proposed treatment sequence and transplantation. Account for cumulative toxicity from PRRT, liver-directed treatment, surgery and systemic therapy."
      ],
      "question_sha256": "6665584e8f1902537c17722d3acbbeb0ca6f5c562e1e8a4c5b8c7b382023f2ea",
      "refs": [
        "N-net",
        "NET-milan"
      ]
    },
    "nelm/observation/clearance": {
      "title": "Resection / recurrence interval",
      "items": [
        "Primary and eligible extrahepatic disease completely resected, with at least 6 months without recurrence before the exception request.",
        "Current extrahepatic disease or excluded lung/bone metastatic history does not meet this route."
      ],
      "question_sha256": "bc12543433fdc0d902c9162bd172b2f6905f04e9d552ad8bb87d733b5e6ea3f7",
      "refs": [
        "N-net"
      ]
    },
    "nelm/observation/imaging": {
      "title": "Metastatic workup",
      "items": [
        "A negative metastatic workup must include functional imaging as well as anatomic staging. Resolve suspicious findings and confirm that imaging timing is acceptable for the request."
      ],
      "question_sha256": "2a1b995910f41986fb4fca9ec2b54cb15f12abfc27dda6cc79d9ebb5a6fd4b9c",
      "refs": [
        "N-net"
      ]
    },
    "nelm/observation/control": {
      "title": "Liver disease / clinical status",
      "items": [
        "Liver disease remains unresectable, with disease control and an acceptable expected transplant benefit confirmed by the NET/transplant team. Reassess hepatic burden, growth and clinical fitness."
      ],
      "question_sha256": "a1aa51647e67c6512531be65eddf85c353245eb47ac359c138e51ddc2574afad",
      "refs": [
        "N-net",
        "NET-milan"
      ]
    },
    "nelm/review/criteria": {
      "title": "Exception criteria",
      "items": [
        "Confirm grade, portal-drained primary, resection/clearance interval, liver-only disease, functional staging and clinical benefit. Age/burden restrictions derived from a cohort remain local selection choices."
      ],
      "question_sha256": "9127cf4a75f65545f7bf5ebc9d857028d1b9c389984bec333ff011c06ffe0729",
      "refs": [
        "N-net",
        "NET-milan"
      ]
    },
    "nelm/follow-up/plan": {
      "title": "Care plan / follow-up",
      "items": [
        "Review explant grade/burden, functional symptoms and treatment history. Agree disease-specific recurrence surveillance with the NET and transplant teams."
      ],
      "question_sha256": "ce9a593901eaefcb1541e8199be048f16cb0474c7306ab5107bb9e0f29c96a15",
      "refs": [
        "N-net",
        "NET-milan"
      ]
    },
    "hehe/diagnosis/pathology": {
      "title": "Histology",
      "items": [
        "Expert pathology must confirm HEHE and exclude angiosarcoma/hemangiosarcoma. An unresolved diagnosis cannot enter the HEHE route."
      ],
      "question_sha256": "8233dae7bd41ab7ecf210df19271ef730f541fb08d221b64fc7b3cd495ce243e",
      "refs": [
        "N-hehe",
        "E-consensus"
      ]
    },
    "hehe/stage/vascular": {
      "title": "Macrovascular invasion",
      "items": [
        "No macrovascular invasion on imaging or biopsy for the guidance-supported HEHE exception route."
      ],
      "question_sha256": "a9b46a9c0d7dcb567411680756c9446b9d4b8750f9bdc1b148528ff6e50e02fd",
      "refs": [
        "N-hehe"
      ]
    },
    "hehe/stage/strategy": {
      "title": "Treatment strategy",
      "items": [
        "Consider transplantation for unresectable liver disease when expected benefit supports it. If resection or observation is preferable, use that management route."
      ],
      "question_sha256": "0c4f1a96e58c2e8e34870c89024b3a49ac5ea80ac5407ac9de921e8f93555576",
      "refs": [
        "N-hehe",
        "E-consensus"
      ]
    },
    "hehe/stage/extrahepatic": {
      "title": "Extrahepatic disease",
      "items": [
        "Extrahepatic disease alone does not exclude HEHE MELD-exception consideration under NLRB guidance. Review its sites, behavior and effect on expected transplant benefit."
      ],
      "question_sha256": "ee9d11f68310fb7ae1b8fe2bc66dd8dbead3ea8eb7dd3501a969c0fbc40d06af",
      "refs": [
        "N-hehe",
        "E-consensus"
      ]
    },
    "hehe/stage/rupture": {
      "title": "Tumour rupture",
      "items": [
        "The current clinical pathway requires no prior tumor rupture. Confirm the history from imaging, bleeding events and operative records.",
        "Uncertain rupture requires review; active tumor-related bleeding requires immediate clinical management."
      ],
      "question_sha256": "fcd6edf6df6ea2d1625d4f6662eb57a00070ed331b40668f3b2f60484435795c",
      "refs": [
        "E-consensus"
      ]
    },
    "hehe/risk/criteria": {
      "title": "Resectability / invasion / rupture",
      "items": [
        "For the current route: unresectable HEHE, no macrovascular invasion, and no prior tumor rupture. Assess these requirements separately from prognostic counseling."
      ],
      "question_sha256": "051461e0e030ac7ea35a8eb46094cca7a83223be67e25c977027ca114dd72d11",
      "refs": [
        "N-hehe",
        "E-consensus"
      ]
    },
    "hehe/risk/benefit": {
      "title": "Transplant benefit",
      "items": [
        "The transplant team must support expected benefit after reviewing disease tempo, involved sites and nontransplant alternatives. Unresolved benefit requires further review."
      ],
      "question_sha256": "a1eb7675a27728b7cd773ace2939da5fd505bcd719835f229c5f591c55f88f4c",
      "refs": [
        "E-score",
        "E-consensus"
      ]
    },
    "hehe/review/criteria": {
      "title": "Exception criteria",
      "items": [
        "Confirm biopsy-proven HEHE, unresectability and absence of macrovascular invasion for the exception request. Separately confirm clinical suitability, including no prior tumour rupture, and assess how any extrahepatic disease affects expected transplant benefit."
      ],
      "question_sha256": "b8919f5d421e94c216582fcf95bc0569c9a38d33abcbaa44b0763b791ebe97db",
      "refs": [
        "N-hehe",
        "E-consensus"
      ]
    },
    "hehe/follow-up/plan": {
      "title": "Care plan / follow-up",
      "items": [
        "Reconcile explant and pretransplant findings; agree risk-informed imaging and long-term recurrence assessment. No universal OPTN surveillance interval is specified."
      ],
      "question_sha256": "825e40d3a3044c116b686df410075287f67ba16c29afab25b06f21f9e456e726",
      "refs": [
        "E-score",
        "E-consensus"
      ]
    },
    "hca/characterize/diagnosis": {
      "title": "Diagnosis / complications",
      "items": [
        "Confirm HCA and characterize size, number, growth, bleeding and relevant risk factors.",
        "Suspected malignant transformation requires its diagnostic assessment; unstable hemorrhage requires urgent management."
      ],
      "question_sha256": "0cc1e64e95fe8b5d4e46180613fc18b3535394d15097653f3414a74cb92df099",
      "refs": [
        "N-hca",
        "A-easl"
      ]
    },
    "hca/standard-care/bleeding": {
      "title": "Unstable bleeding",
      "items": [
        "Hemodynamic stability is required for elective planning. Active unstable bleeding requires urgent resuscitation and hemorrhage control before reassessing long-term treatment."
      ],
      "question_sha256": "cf0a78e86abefb11c0d9452ca92ee04760cdebed69b8563539d1c81d8c26bfe3",
      "refs": [
        "A-easl"
      ],
      "condition": "The patient is hemodynamically stable, without unstable bleeding."
    },
    "hca/standard-care/management": {
      "title": "Nontransplant options",
      "items": [
        "Use suitable nontransplant management first. Transplant consideration requires no adequate conventional approach or a qualifying exceptional condition."
      ],
      "question_sha256": "c166d08f8615737572f5a33dec4634a8e1ba3bd7444b650942295ba97889e29b",
      "refs": [
        "N-hca",
        "A-easl"
      ]
    },
    "hca/exception-route/route": {
      "title": "Exception indication",
      "items": [
        "The guidance alternatives are: HCA with glycogen storage disease or Abernethy malformation; unresectable β-catenin-mutated HCA; unresectable adenomatosis with >10 lesions; or the treatment-failure combination below.",
        "These are alternative routes. Multiplicity alone does not establish eligibility."
      ],
      "question_sha256": "b0db121a0e54571b9b075faa17df9da67cb4e3bbbf2e7f6833a66efbbe960f12",
      "refs": [
        "N-hca"
      ],
      "suppressHelp": true
    },
    "hca/transformation/diagnosis": {
      "title": "Malignant transformation",
      "items": [
        "Use the HCA route while HCA remains the verified diagnosis. Established malignancy requires the relevant cancer pathway; unresolved malignant potential requires expert diagnostic review."
      ],
      "question_sha256": "2024ee5668b9e4f852acd0cefc0b015f0083e7523d321648787d72a5da5756a4",
      "refs": [
        "N-hca",
        "A-easl"
      ]
    },
    "hca/review/criteria": {
      "title": "Exception criteria",
      "items": [
        "Confirm the specific guidance alternative, unresectability where required, prior management and expected benefit. Molecular thresholds narrower than guidance need explicit local agreement."
      ],
      "question_sha256": "5252df12b4f75d4ad925733b671e85da0b40800a024ef60f0e2995ecccc0f5df",
      "refs": [
        "N-hca",
        "A-easl"
      ]
    },
    "hca/follow-up/plan": {
      "title": "Care plan / follow-up",
      "items": [
        "Reassess bleeding or transformation while waiting. After transplant, review explant findings and continuing care for the underlying metabolic/vascular condition."
      ],
      "question_sha256": "847a54eb686944c51ae397f9a5dae1cf80836e899d7eb077bf4b992cc1d3647a",
      "refs": [
        "N-hca",
        "A-easl"
      ]
    },
    "icca/review/reviews": {
      "title": "Selection / exception review",
      "items": [
        "The transplant team’s clinical-selection decision and the applicable MELD-exception review must both be completed and documented separately. One does not approve the other."
      ],
      "question_sha256": "c10fddcad4d6b12c691d6eeff7137c7e1e6a8773d64515328be677ff2c47da5e",
      "refs": [
        "N-icca",
        "I-cohort"
      ],
      "suppressHelp": true
    },
    "crlm/review/reviews": {
      "title": "Selection / exception review",
      "items": [
        "The transplant team’s clinical-selection decision and the applicable MELD-exception review must both be completed and documented separately. One does not approve the other."
      ],
      "question_sha256": "fed39096d3118528dc4ecc8ecf0db7ad6aaf703eeadbe47cc9d1aed59678b828",
      "refs": [
        "N-crlm",
        "C-transmet"
      ],
      "suppressHelp": true
    },
    "nelm/review/reviews": {
      "title": "Selection / exception review",
      "items": [
        "The transplant team’s clinical-selection decision and the applicable MELD-exception review must both be completed and documented separately. One does not approve the other."
      ],
      "question_sha256": "8e5438ca5eeb0d2d34b11852c4c091b769c07197345639cb8e827232dede8add",
      "refs": [
        "N-net",
        "NET-milan"
      ],
      "suppressHelp": true
    },
    "hehe/review/reviews": {
      "title": "Selection / exception review",
      "items": [
        "The transplant team’s clinical-selection decision and the applicable MELD-exception review must both be completed and documented separately. One does not approve the other."
      ],
      "question_sha256": "9add166171634312fc03f0e1e29c096a2f476dfd46738fdc75ddbb0f3f99b6e5",
      "refs": [
        "N-hehe",
        "E-consensus"
      ],
      "suppressHelp": true
    },
    "hca/review/reviews": {
      "title": "Selection / exception review",
      "items": [
        "The transplant team’s clinical-selection decision and the applicable MELD-exception review must both be completed and documented separately. One does not approve the other."
      ],
      "question_sha256": "5f31b2d7bfe72bc40823cc503d8c8ebb7a46341b455b46e34cdc241872462925",
      "refs": [
        "N-hca",
        "A-easl"
      ],
      "suppressHelp": true
    },
    "hcc/after-transplant/concern": {
      "title": "New concern",
      "items": [
        "Routine follow-up applies when no clinical concern remains unresolved. Suspected recurrence, progression or a new safety concern requires prompt assessment and an updated care plan."
      ],
      "question_sha256": "96b9a128a7929c904ed818401d3a8394b132910931fdd94e7501b1cd03aba862",
      "refs": [
        "H-aasld",
        "H-policy"
      ]
    },
    "pcca/follow-up/concern": {
      "title": "New concern",
      "items": [
        "Routine follow-up applies when no clinical concern remains unresolved. Suspected recurrence, progression or a new safety concern requires prompt assessment and an updated care plan."
      ],
      "question_sha256": "318aa2c1a7746b03f8e4fc4dd2f78c500c78871326439049587a33ccd869b084",
      "refs": [
        "P-policy",
        "P-cohort"
      ]
    },
    "icca/follow-up/phase": {
      "title": "Before or after transplant",
      "items": [
        "Before transplantation: recheck selection, disease control, fitness and the care plan.",
        "After transplantation: assess the recipient, graft, recurrence and continuing care; pretransplant selection boundaries do not prevent postoperative follow-up."
      ],
      "question_sha256": "913a5a38efb9f93f1b44d09f04bee3902b5c95269c475f0824c9031a5e4a25a8",
      "refs": [
        "N-icca",
        "I-cohort"
      ],
      "suppressHelp": true
    },
    "icca/follow-up/concern": {
      "title": "New concern",
      "items": [
        "Routine follow-up applies when no clinical concern remains unresolved. Suspected recurrence, progression or a new safety concern requires prompt assessment and an updated care plan."
      ],
      "question_sha256": "c800f73d1768744035195b96ab0b45df8b6cc2f8045910bb79f6f70bf0058d06",
      "refs": [
        "N-icca",
        "I-cohort"
      ]
    },
    "crlm/transplant/phase": {
      "title": "Before or after transplant",
      "items": [
        "Before transplantation: recheck selection, disease control, fitness and the care plan.",
        "After transplantation: assess the recipient, graft, recurrence and continuing care; pretransplant selection boundaries do not prevent postoperative follow-up."
      ],
      "question_sha256": "5c00002d33243306fc4630e712d41abb8ea88df34ac1715825894a51a24f922b",
      "refs": [
        "N-crlm",
        "C-transmet"
      ],
      "suppressHelp": true
    },
    "crlm/transplant/concern": {
      "title": "New concern",
      "items": [
        "Routine follow-up applies when no clinical concern remains unresolved. Suspected recurrence, progression or a new safety concern requires prompt assessment and an updated care plan."
      ],
      "question_sha256": "e40ece2ff95ab3c5d3888742ee413b51a1ecdd26f9be49ef1b17b6a3ede305dc",
      "refs": [
        "N-crlm",
        "C-transmet"
      ]
    },
    "nelm/follow-up/phase": {
      "title": "Before or after transplant",
      "items": [
        "Before transplantation: recheck selection, disease control, fitness and the care plan.",
        "After transplantation: assess the recipient, graft, recurrence and continuing care; pretransplant selection boundaries do not prevent postoperative follow-up."
      ],
      "question_sha256": "3f0019b10a2f085a5315147a8e6742d3ee9c721ad24b433b8e20fefaccc4e742",
      "refs": [
        "N-net",
        "NET-milan"
      ],
      "suppressHelp": true
    },
    "nelm/follow-up/concern": {
      "title": "New concern",
      "items": [
        "Routine follow-up applies when no clinical concern remains unresolved. Suspected recurrence, progression or a new safety concern requires prompt assessment and an updated care plan."
      ],
      "question_sha256": "bef815fcc23db92a1ccc4209b97412fe7271d14fb10f24294840e7b00a57f0ee",
      "refs": [
        "N-net",
        "NET-milan"
      ]
    },
    "hehe/follow-up/phase": {
      "title": "Before or after transplant",
      "items": [
        "Before transplantation: recheck selection, disease control, fitness and the care plan.",
        "After transplantation: assess the recipient, graft, recurrence and continuing care; pretransplant selection boundaries do not prevent postoperative follow-up."
      ],
      "question_sha256": "53a3bb5f26a12202dd3ebed974b1672639e39ce051987ec5319506fc38f11742",
      "refs": [
        "E-score",
        "E-consensus"
      ],
      "suppressHelp": true
    },
    "hehe/follow-up/concern": {
      "title": "New concern",
      "items": [
        "Routine follow-up applies when no clinical concern remains unresolved. Suspected recurrence, progression or a new safety concern requires prompt assessment and an updated care plan."
      ],
      "question_sha256": "3530c859bbbe0fdf190f941ea2a5dcadf2ba0c435bfd737b650d0fb1025f7b08",
      "refs": [
        "E-score",
        "E-consensus"
      ]
    },
    "hca/follow-up/phase": {
      "title": "Before or after transplant",
      "items": [
        "Before transplantation: recheck selection, disease control, fitness and the care plan.",
        "After transplantation: assess the recipient, graft, recurrence and continuing care; pretransplant selection boundaries do not prevent postoperative follow-up."
      ],
      "question_sha256": "9ae171ba126438796a2c22416e4ceee1e003e88ccba7ab90a099cd047340eac4",
      "refs": [
        "N-hca",
        "A-easl"
      ],
      "suppressHelp": true
    },
    "hca/follow-up/concern": {
      "title": "New concern",
      "items": [
        "Routine follow-up applies when no clinical concern remains unresolved. Suspected recurrence, progression or a new safety concern requires prompt assessment and an updated care plan."
      ],
      "question_sha256": "ea4bd9efbfbfe304dec150f152fdeb4c66ce248aa0dd741046c0e71e9fd5f6bc",
      "refs": [
        "N-hca",
        "A-easl"
      ]
    }
  }
};

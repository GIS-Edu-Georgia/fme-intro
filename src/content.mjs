// Single bilingual source for both the slide deck and the printable cards.
// Every text is { ka, en }. Transformer / format names stay in English in both languages.

export const meta = {
  title: { ka: 'FME: მონაცემთა ავტომატიზაცია GIS-ში', en: 'FME: Data Automation for GIS' },
  sub: {
    ka: 'რა არის FME, რატომ გვჭირდება და როგორ მუშაობს — შესავალი QGIS-ის მომხმარებლებისთვის',
    en: 'What FME is, why we need it and how it works — an introduction for QGIS users',
  },
  repo: 'https://github.com/GIS-Edu-Georgia/fme-intro',
};

// ---------- THEORY ----------
export const theory = [
  {
    id: 'T1',
    title: { ka: 'პრობლემა: მონაცემთა ზოო', en: 'The problem: the data zoo' },
    ka: [
      'ერთი პროექტი = SHP, GeoJSON, Excel, PostGIS, KML, CAD, API…',
      'თითოეულს აქვს საკუთარი სტრუქტურა, ველების სახელები, კოორდინატთა სისტემა (CRS) და კოდირება.',
      'QGIS-ში ყველაფერს ხელით ვხსნით, ვასწორებთ და ვინახავთ — ერთხელ კარგია, მეათე ჯერზე მტკივნეულია.',
      'კითხვა: როგორ გავიმეოროთ იგივე სამუშაო ხვალ, ახალი მონაცემებით, შეცდომის გარეშე?',
    ],
    en: [
      'One project = SHP, GeoJSON, Excel, PostGIS, KML, CAD, APIs…',
      'Each has its own structure, field names, coordinate reference system (CRS) and encoding.',
      'In QGIS we open, fix and save everything by hand — fine once, painful the tenth time.',
      'The question: how do we repeat the same job tomorrow, with new data, without mistakes?',
    ],
    task: {
      ka: 'ჩამოთვალეთ 3 ფორმატი, რომლითაც ბოლო თვეში იმუშავეთ. რა გიჭირდათ მათ შორის გადასვლისას?',
      en: 'List 3 formats you worked with last month. What was hard when moving between them?',
    },
  },
  {
    id: 'T2',
    title: { ka: 'რა არის FME?', en: 'What is FME?' },
    ka: [
      'FME = Feature Manipulation Engine — პროგრამა, რომელიც მონაცემებს კითხულობს, გარდაქმნის და წერს.',
      'შემქმნელი: Safe Software (კანადა, დაარსდა 1993).',
      'სივრცითი ETL, რომელიც დღეს ზოგადი მონაცემთა ინტეგრაციის პლატფორმაა; მხარს უჭერს ასობით ფორმატს (Safe-ის მონაცემით 450+).',
      'სამუშაოს ვხატავთ ბლოკებით (no-code); საჭიროების შემთხვევაში ვამატებთ Python-ს.',
      'კომერციული პროდუქტია (ლიცენზია/სატესტო პერიოდი); სასწავლო მასალა უფასოა — Safe-ის FME Academy.',
    ],
    en: [
      'FME = Feature Manipulation Engine — software that reads, transforms and writes data.',
      'Made by Safe Software (Canada, founded 1993).',
      'Spatial ETL that grew into a general data-integration platform; supports hundreds of formats (450+ per Safe).',
      'You draw the job with blocks (no-code); add Python when you need it.',
      'Commercial product (licence / trial); the training material is free — Safe’s FME Academy.',
    ],
    task: {
      ka: 'თქვენი სიტყვებით: FME „მონაცემთა მთარგმნელია“. რას ნიშნავს ეს?',
      en: 'In your own words: FME is a “data translator”. What does that mean?',
    },
  },
  {
    id: 'T3',
    title: { ka: 'ETL: წაიკითხე → გარდაქმენი → ჩაწერე', en: 'ETL: Read → Transform → Write' },
    chain: ['Reader', 'Transformers', 'Writer'],
    ka: [
      'Extract (ამოღება) = Reader — კითხულობს წყაროს.',
      'Transform (გარდაქმნა) = Transformers — ფილტრავს, ასწორებს, ითვლის, აკავშირებს.',
      'Load (ჩატვირთვა) = Writer — წერს შედეგს სასურველ ფორმატში.',
      'სამივე ერთად ქმნის workspace-ს (.fmw ფაილი) — ეს თქვენი გამეორებადი „რეცეპტია“.',
    ],
    en: [
      'Extract = Reader — reads the source.',
      'Transform = Transformers — filter, fix, calculate, join.',
      'Load = Writer — writes the result in the target format.',
      'Together they form a workspace (.fmw file) — your repeatable “recipe”.',
    ],
    task: {
      ka: 'QGIS-ში რომელ ინსტრუმენტს ჰგავს? (მინიშნება: Graphical Modeler / Processing Toolbox)',
      en: 'Which QGIS tool does it resemble? (Hint: Graphical Modeler / Processing Toolbox)',
    },
  },
  {
    id: 'T4',
    title: { ka: 'ძირითადი ცნებები', en: 'Core concepts' },
    ka: [
      'Feature — ერთი ობიექტი: გეომეტრია + ატრიბუტები (QGIS-ში „ჩანაწერი“).',
      'Reader / Writer — მონაცემთა წყარო და დანიშნულება; ფორმატი მეორეხარისხოვანია.',
      'Transformer — ერთი მოქმედება (მაგ. Reprojector, Clipper, Tester). ასობით სტანდარტული ბლოკია.',
      'Connection — ხაზი, რომლითაც feature-ები ერთი ბლოკიდან მეორეში მიდის; გამოსავალი პორტებია (Passed / Failed).',
      'Parameter — ცვლადი (საქაღალდე, მანძილი, CRS), რომლითაც workspace მოქნილი ხდება.',
      'Workspace — მთელი სქემა; Translation Log — მისი გაშვების ანგარიში.',
    ],
    en: [
      'Feature — one object: geometry + attributes (a “record” in QGIS).',
      'Reader / Writer — source and destination; the format is secondary.',
      'Transformer — one action (e.g. Reprojector, Clipper, Tester). Hundreds of built-in blocks.',
      'Connection — the line that carries features from one block to the next; outputs are ports (Passed / Failed).',
      'Parameter — a variable (folder, distance, CRS) that makes the workspace flexible.',
      'Workspace — the whole diagram; Translation Log — the report of its run.',
    ],
    task: {
      ka: 'ერთ feature-ს რა ორი ნაწილი აქვს? რომელი მათგანია „Name = Tbilisi“?',
      en: 'What two parts does a feature have? Which one is “Name = Tbilisi”?',
    },
  },
  {
    id: 'T5',
    title: { ka: 'რატომ FME? ხუთი მიზეზი', en: 'Why FME? Five reasons' },
    ka: [
      'გამეორებადობა — იგივე სქემა ათასჯერ, იგივე შედეგით.',
      'ხილვადობა — პროცესი ჩანს სქემაზე: ვისაც არ დაუწერია, ისიც გაიგებს.',
      'ფორმატებს შორის თარგმნა — ველების გადარქმევა, ტიპები, CRS ერთ ადგილას.',
      'ავტომატიზაცია — ბრძანების ხაზიდან, განრიგით ან სერვერზე (FME Flow).',
      'კონტროლი და შემოწმება — ვხედავთ, რამდენი feature გავიდა თითოეულ ეტაპზე.',
    ],
    en: [
      'Repeatability — the same diagram a thousand times, the same result.',
      'Visibility — the process is on the diagram: even someone who did not write it can follow it.',
      'Translation between formats — renaming fields, types, CRS in one place.',
      'Automation — from the command line, on a schedule or on a server (FME Flow).',
      'Control and checking — you see how many features left each step.',
    ],
    task: {
      ka: 'რომელი ამოცანა გაქვთ, რომელსაც კვირაში 2+ ჯერ იმეორებთ?',
      en: 'Which task do you repeat twice or more a week?',
    },
  },
  {
    id: 'T6',
    title: { ka: 'FME vs QGIS vs GDAL: სწორი ხელსაწყო', en: 'FME vs QGIS vs GDAL: the right tool' },
    ka: [
      'QGIS — ინტერაქტიული ანალიზი, ვიზუალიზაცია, კარტოგრაფია, რედაქტირება. უფასო, ღია კოდი.',
      'GDAL/ogr2ogr — სწრაფი ბრძანების ხაზი ფორმატის გადასაყვანად; ღია კოდი, მაგრამ რთული სქემა ტექსტად იწერება.',
      'FME — რთული, მრავალეტაპიანი, გამეორებადი მონაცემთა ნაკადები გრაფიკულად; ფასიანი.',
      'ხშირად ერთად მუშაობენ: FME ამზადებს/ასუფთავებს მონაცემს, QGIS ხატავს რუკას.',
      'ერთჯერადი რუკა → QGIS. ერთი ფაილის გადაყვანა → ogr2ogr. რთული ნაკადი, ბევრი წყარო, რეგულარულად → FME.',
    ],
    en: [
      'QGIS — interactive analysis, visualisation, cartography, editing. Free, open source.',
      'GDAL/ogr2ogr — fast command line for format conversion; open source, but complex flows become text scripts.',
      'FME — complex, multi-step, repeatable data flows built graphically; paid.',
      'They often work together: FME prepares/cleans the data, QGIS draws the map.',
      'One-off map → QGIS. Convert one file → ogr2ogr. Complex flow, many sources, regularly → FME.',
    ],
    task: {
      ka: 'რომელ ხელსაწყოს აირჩევდით: (ა) ერთი SHP→GeoJSON, (ბ) 40 ფაილის ყოველკვირეული გასუფთავება და PostGIS-ში ჩატვირთვა?',
      en: 'Which tool would you pick: (a) one SHP→GeoJSON, (b) cleaning 40 files weekly and loading them to PostGIS?',
    },
  },
  {
    id: 'T7',
    title: { ka: 'FME Form და FME Flow', en: 'FME Form and FME Flow' },
    ka: [
      'FME Form (ადრე Desktop/Workbench) — კომპიუტერზე; აქ ვაგებთ და ვუშვებთ workspace-ს.',
      'FME Flow (ადრე Server) — სერვერზე; აქვეყნებს workspace-ებს, უშვებს განრიგით, ტრიგერით, ვებ-აპლიკაციად.',
      'მოდელი: ავტორი ხატავს Form-ში → აქვეყნებს Flow-ზე → სხვები უშვებენ ღილაკით ან ავტომატურად.',
      'დამატებით: FME Hub — საზოგადოების მიერ გაზიარებული transformer-ები და workspace-ები.',
    ],
    en: [
      'FME Form (formerly Desktop/Workbench) — on your computer; where you build and run workspaces.',
      'FME Flow (formerly Server) — on a server; publishes workspaces, runs them on a schedule, by trigger or as a web app.',
      'Model: an author draws in Form → publishes to Flow → others run it by button or automatically.',
      'Also: FME Hub — transformers and workspaces shared by the community.',
    ],
    task: {
      ka: 'ვის დაეხმარება Flow უფრო მეტად: ერთ ანალიტიკოსს თუ 20 თანამშრომელს, რომელსაც კოდი არ ესმის?',
      en: 'Who gains more from Flow: one analyst, or 20 colleagues who do not code?',
    },
  },
  {
    id: 'T8',
    title: { ka: 'FME რეალურ სამყაროში', en: 'FME in the real world' },
    ka: [
      'UK Power Networks: ბარათების სურათები → Azure → რიგი (Queue) → Google Gemini → Azure SQL ბაზა.',
      'City of Naperville: Survey123 → FME → Cityworks (სამუშაო დავალება) → Power BI.',
      'FME შუაშია და აკავშირებს სისტემებს, რომლებიც ერთმანეთს „არ ესმით“. (მაგალითები: Safe Software-ის სასწავლო მასალა.)',
    ],
    en: [
      'UK Power Networks: card images → Azure → Queue → Google Gemini → Azure SQL database.',
      'City of Naperville: Survey123 → FME → Cityworks (work orders) → Power BI.',
      'FME sits in the middle and connects systems that do not “understand” each other. (Examples: Safe Software training material.)',
    ],
    task: {
      ka: 'რომელ ორ სისტემას აკავშირებთ ყველაზე ხშირად ხელით? როგორ გამოიყურებოდა მათ შორის FME?',
      en: 'Which two systems do you connect by hand most often? What would FME between them look like?',
    },
  },
];

// ---------- PRACTICE: workflows ----------
export const practice = [
  {
    id: 'P1',
    title: { ka: 'ფორმატის გადაყვანა: SHP → GeoJSON', en: 'Format conversion: SHP → GeoJSON' },
    chain: ['Reader: Esri Shapefile', 'Writer: GeoJSON'],
    ka: [
      'File → Generate Workspace: Input = SHP, Output = GeoJSON.',
      'FME თვითონ ქმნის Reader-ს, Writer-ს და აკავშირებს.',
      'Run (▶). შედეგი ჩანს Visual Preview-ში.',
      'შეამოწმეთ QGIS-ში: ატრიბუტები და CRS იგივეა?',
    ],
    en: [
      'File → Generate Workspace: Input = SHP, Output = GeoJSON.',
      'FME creates the Reader, the Writer and connects them.',
      'Run (▶). The result shows in Visual Preview.',
      'Check in QGIS: are the attributes and CRS the same?',
    ],
    tip: {
      ka: 'ეს ოთხი წამი იცვლის ათეულობით ხელით ნაბიჯს. ყველა სხვა workflow ამის ზემოთ შენდება.',
      en: 'This takes four seconds instead of dozens of manual steps. Every other workflow builds on this.',
    },
    task: {
      ka: 'გადაიყვანეთ ნებისმიერი თქვენი SHP GeoJSON-ად და KML-ად — რა შეიცვალა?',
      en: 'Convert any of your SHP files to GeoJSON and to KML — what changed?',
    },
  },
  {
    id: 'P2',
    title: { ka: 'კოორდინატთა სისტემის შეცვლა', en: 'Changing the coordinate system' },
    chain: ['Reader', 'Reprojector', 'Writer'],
    ka: [
      'ჩასვით Reprojector: Source = EPSG:4326, Destination = EPSG:32638 (UTM 38N, საქართველოსთვის).',
      'თუ წყარო CRS არ იცის, გამოიყენეთ CoordinateSystemSetter.',
      'Run და შეადარეთ კოორდინატები Data Inspector-ში.',
      'ერთი workspace — ათეული ფაილი: Reader-ს wildcard (*.shp) მიუთითეთ.',
    ],
    en: [
      'Add a Reprojector: Source = EPSG:4326, Destination = EPSG:32638 (UTM 38N, for Georgia).',
      'If the source CRS is unknown, use CoordinateSystemSetter first.',
      'Run and compare coordinates in the Data Inspector.',
      'One workspace — dozens of files: give the Reader a wildcard (*.shp).',
    ],
    tip: {
      ka: 'ყველაზე ხშირი შეცდომა: Reprojector წყარო CRS-ის გარეშე. ყოველთვის ჯერ გაარკვიეთ, რა CRS აქვს მონაცემს.',
      en: 'Most common mistake: a Reprojector without a known source CRS. Always find out the data’s CRS first.',
    },
    task: {
      ka: 'რა განსხვავებაა 4326 და 32638 კოორდინატებს შორის? (გრადუსი vs მეტრი)',
      en: 'What is the difference between 4326 and 32638 coordinates? (degrees vs metres)',
    },
  },
  {
    id: 'P3',
    title: { ka: 'ფილტრაცია: მხოლოდ სასურველი ობიექტები', en: 'Filtering: keep only what you need' },
    chain: ['Reader', 'Tester', 'Writer (Passed)', 'Logger (Failed)'],
    ka: [
      'Tester-ში პირობა: population > 5000 (ან სხვა ველი).',
      'Passed → Writer. Failed → Logger ან მეორე Writer („უარყოფილები“).',
      'ხაზზე ჩანს feature-ების რაოდენობა — დარწმუნდით, რომ ჯამი ემთხვევა.',
      'რამდენიმე პირობა: AND / OR ერთ Tester-ში.',
    ],
    en: [
      'In Tester set a condition: population > 5000 (or another field).',
      'Passed → Writer. Failed → Logger or a second Writer (“rejected”).',
      'Feature counts show on the connections — make sure the totals add up.',
      'Several conditions: AND / OR inside one Tester.',
    ],
    tip: {
      ka: 'QGIS-ში ეს „Select by expression“-ია — განსხვავება ისაა, რომ აქ პირობა შენახულია და გამეორებადია.',
      en: 'In QGIS this is “Select by expression” — the difference is that here the condition is saved and repeatable.',
    },
    task: {
      ka: 'გაფილტრეთ მუნიციპალიტეტები, რომლებშიც მოსახლეობა 10 000-ზე მეტია. რამდენი დარჩა?',
      en: 'Filter municipalities with a population above 10 000. How many remain?',
    },
  },
  {
    id: 'P4',
    title: { ka: 'ჭრა პოლიგონით', en: 'Clipping with a polygon' },
    chain: ['Reader: ხაზები / roads', 'Reader: საზღვარი / boundary', 'Clipper', 'Writer'],
    ka: [
      'ორი Reader: გასაჭრელი მონაცემი (Clippee) და საჭრელი პოლიგონი (Clipper).',
      'Clipper ბლოკს ორი შესასვლელი აქვს: Clipper და Clippee.',
      'გამოსასვლელი Inside — ის, რაც პოლიგონშია; Outside — დანარჩენი.',
      'ორივე მონაცემს ერთი CRS უნდა ჰქონდეს (Reprojector!).',
    ],
    en: [
      'Two Readers: the data to cut (Clippee) and the cutting polygon (Clipper).',
      'The Clipper block has two inputs: Clipper and Clippee.',
      'Output Inside — what is within the polygon; Outside — the rest.',
      'Both datasets must share one CRS (Reprojector!).',
    ],
    tip: {
      ka: 'Clipper-ის შედეგი ცარიელია? 90%-ში CRS-ები განსხვავდება — ჯერ ეს შეამოწმეთ.',
      en: 'Clipper gives an empty result? In 90% of cases the CRSs differ — check that first.',
    },
    task: {
      ka: 'გამოჭერით გზები ერთი მუნიციპალიტეტის საზღვრით.',
      en: 'Clip the roads with one municipality boundary.',
    },
  },
  {
    id: 'P5',
    title: { ka: 'ცხრილის მიბმა რუკასთან (Excel/CSV → პოლიგონი)', en: 'Joining a table to a map (Excel/CSV → polygon)' },
    chain: ['Reader: პოლიგონები', 'Reader: CSV/Excel', 'FeatureMerger', 'Writer'],
    ka: [
      'პოლიგონები = Requestor; ცხრილი = Supplier.',
      'Join On: საერთო გასაღები (მაგ. კოდი ან სახელი).',
      'Merged → შედეგი; NotMerged / Unreferenced → შესამოწმებელი ჩანაწერები.',
      'ახალ FME-ში არის ასევე Joiner (Left / Inner / Full join).',
    ],
    en: [
      'Polygons = Requestor; table = Supplier.',
      'Join On: a shared key (e.g. a code or a name).',
      'Merged → result; NotMerged / Unreferenced → records to check.',
      'Newer FME also has Joiner (Left / Inner / Full join).',
    ],
    tip: {
      ka: 'სწორედ აქ ჩანს FME-ის ძალა: ხედავთ, რომელი ჩანაწერები ვერ მოერგო (მაგალითად, სახელებში ბეჭდური შეცდომა).',
      en: 'This is where FME shines: you see exactly which records did not match (e.g. a typo in a name).',
    },
    task: {
      ka: 'მიაბით მოსახლეობის CSV რეგიონების SHP-ს. რამდენი ჩანაწერი ვერ მოერგო და რატომ?',
      en: 'Join a population CSV to a regions SHP. How many records did not match, and why?',
    },
  },
  {
    id: 'P6',
    title: { ka: 'სივრცითი ანალიზი: Buffer + Dissolve', en: 'Spatial analysis: Buffer + Dissolve' },
    chain: ['Reader', 'Buffer', 'Dissolver', 'AreaCalculator', 'Writer'],
    ka: [
      'Buffer: მანძილი — 500 მ (მეტრიან CRS-ში!).',
      'Dissolver: გადაფარული ზონების გაერთიანება.',
      'AreaCalculator: ფართობი ახალ ატრიბუტში.',
      'მანძილი გააკეთეთ published parameter-ად, რომ შეცვლა გაშვებისას შეიძლებოდეს.',
    ],
    en: [
      'Buffer: distance — 500 m (in a metric CRS!).',
      'Dissolver: merge overlapping zones.',
      'AreaCalculator: area into a new attribute.',
      'Make the distance a published parameter so it can be changed at run time.',
    ],
    tip: {
      ka: 'ეს QGIS-ის Buffer → Dissolve → Field calculator-ს იმეორებს; განსხვავება — სქემა ერთი ღილაკით ხელახლა გაეშვება.',
      en: 'This repeats QGIS Buffer → Dissolve → Field calculator; the difference — the diagram re-runs with one button.',
    },
    task: {
      ka: 'ააგეთ 300 მ ზონა სკოლების გარშემო; დათვალეთ საერთო ფართობი.',
      en: 'Build a 300 m zone around schools; compute the total area.',
    },
  },
  {
    id: 'P7',
    title: { ka: 'ბევრი ფაილი ერთად (batch)', en: 'Many files at once (batch)' },
    chain: ['Reader: *.shp (wildcard)', 'AttributeManager', 'Reprojector', 'Writer (ერთი ფაილი / one file)'],
    ka: [
      'Reader-ში მიუთითეთ საქაღალდე და ნიღაბი: *.shp — ყველა ფაილი ერთ Reader-ში შედის.',
      'ატრიბუტი fme_feature_type გვეუბნება, რომელი ფაილიდან მოვიდა feature.',
      'AttributeManager: ველების გადარქმევა და დაჯგუფება ერთ სტანდარტულ სქემაზე.',
      'Writer: ერთი გაერთიანებული ფაილი ან თითო ფაილზე თითო გამოსავალი (fanout).',
    ],
    en: [
      'In the Reader give a folder and a mask: *.shp — all files go through one Reader.',
      'The attribute fme_feature_type says which file a feature came from.',
      'AttributeManager: rename and arrange fields into one standard schema.',
      'Writer: one merged file, or one output per input (fanout).',
    ],
    tip: {
      ka: 'ეს ის შემთხვევაა, სადაც ხელით მუშაობა საათებს ართმევს, workspace კი წუთებში ასრულებს.',
      en: 'This is where manual work takes hours and a workspace takes minutes.',
    },
    task: {
      ka: 'გააერთიანეთ 5 ფაილი ერთ GeoPackage-ში სტანდარტული ველებით.',
      en: 'Merge 5 files into one GeoPackage with standard fields.',
    },
  },
  {
    id: 'P8',
    title: { ka: 'ვებ-მონაცემები: API-დან რუკამდე', en: 'Web data: from API to map' },
    chain: ['Creator', 'HTTPCaller', 'GeoJSON Reader / FeatureReader', 'Reprojector', 'Writer'],
    ka: [
      'Creator იძლევა ერთ „ცარიელ“ feature-ს, რომელიც დაიწყებს ნაკადს.',
      'HTTPCaller: URL-ის გამოძახება (მაგ. ღია GeoJSON ფიდი, როგორიცაა USGS-ის მიწისძვრები).',
      'შედეგი ტექსტია — გადააქციეთ feature-ებად (FeatureReader / JSONFragmenter).',
      'განრიგით გაშვებისას რუკა ყოველდღე თავისით განახლდება.',
    ],
    en: [
      'Creator gives one “empty” feature that starts the flow.',
      'HTTPCaller: call a URL (e.g. an open GeoJSON feed such as USGS earthquakes).',
      'The result is text — turn it into features (FeatureReader / JSONFragmenter).',
      'Run on a schedule and the map refreshes itself every day.',
    ],
    tip: {
      ka: 'API-ის გამოყენების წესები (rate limit, ლიცენზია) ყოველთვის წაიკითხეთ.',
      en: 'Always read the API’s usage rules (rate limit, licence).',
    },
    task: {
      ka: 'ჩამოტვირთეთ ბოლო 24 საათის მიწისძვრები და გახსენით QGIS-ში.',
      en: 'Download the last 24 hours of earthquakes and open them in QGIS.',
    },
  },
  {
    id: 'P9',
    title: { ka: 'ბაზაში ჩატვირთვა: PostGIS', en: 'Loading to a database: PostGIS' },
    chain: ['Reader', 'ChangeDetector', 'Writer: PostGIS (Insert / Update / Delete)'],
    ka: [
      'Database Connection ერთხელ ინახება და ყველა workspace-ში გამოიყენება.',
      'Writer-ში Feature Operation: Insert, Update ან Delete.',
      'ChangeDetector ადარებს ძველ და ახალ მონაცემს — ბაზაში მხოლოდ ცვლილებები იწერება.',
      'ცხრილის სქემა (ველები, ტიპები) workspace-ში ჩანს და კონტროლდება.',
    ],
    en: [
      'A Database Connection is saved once and reused in every workspace.',
      'In the Writer set Feature Operation: Insert, Update or Delete.',
      'ChangeDetector compares old and new data — only the changes are written to the database.',
      'The table schema (fields, types) is visible and controlled in the workspace.',
    ],
    tip: {
      ka: 'პაროლს workspace-ში ნუ ჩაწერთ ღიად — გამოიყენეთ Connection-ები და არ გააზიაროთ ისინი ფაილთან ერთად.',
      en: 'Do not write passwords in plain text in a workspace — use Connections and do not share them with the file.',
    },
    task: {
      ka: 'ჩატვირთეთ ერთი ფენა PostGIS-ში, შეცვალეთ 2 ჩანაწერი და გაუშვით ხელახლა — რა მოხდა?',
      en: 'Load one layer into PostGIS, change 2 records and run again — what happened?',
    },
  },
  {
    id: 'P10',
    title: { ka: 'ხარისხის კონტროლი (QA)', en: 'Quality control (QA)' },
    chain: ['Reader', 'GeometryValidator', 'Tester', 'DuplicateFilter', 'StatisticsCalculator', 'Excel Writer'],
    ka: [
      'GeometryValidator: ცარიელი, თვითგადამკვეთი და არასწორი გეომეტრიები.',
      'Tester: ცარიელი ან დაუშვებელი მნიშვნელობები ატრიბუტებში.',
      'DuplicateFilter: დუბლიკატები გასაღების მიხედვით.',
      'შედეგი: „სუფთა“ მონაცემი + Excel ანგარიში შეცდომებით, რომელიც სხვას გადაეცემა.',
    ],
    en: [
      'GeometryValidator: empty, self-intersecting and invalid geometries.',
      'Tester: empty or disallowed attribute values.',
      'DuplicateFilter: duplicates by key.',
      'Result: “clean” data + an Excel report of errors you can hand to someone.',
    ],
    tip: {
      ka: 'QA workflow ერთხელ იწერება და ყველა ახალ მონაცემზე გამოიყენება — ეს ორგანიზაციის სტანდარტი ხდება.',
      en: 'A QA workflow is written once and run on every new dataset — it becomes an organisation standard.',
    },
    task: {
      ka: 'იპოვეთ თქვენი ფენის არასწორი გეომეტრიები და ჩამოთვალეთ ისინი ცხრილში.',
      en: 'Find the invalid geometries in your layer and list them in a table.',
    },
  },
  {
    id: 'P11',
    title: { ka: 'ავტომატიზაცია: პარამეტრები და ბრძანების ხაზი', en: 'Automation: parameters and the command line' },
    chain: ['Published Parameters', 'Workspace', 'fme.exe / FME Flow'],
    ka: [
      'Published Parameter-ები (საქაღალდე, მანძილი, CRS) workspace-ს „ხელსაწყოდ“ აქცევს.',
      'ბრძანების ხაზი: fme workspace.fmw --DIST 500 --SRC_FOLDER data/',
      'განრიგი: Windows Task Scheduler ან cron; სერვერზე — FME Flow Automations / Schedules.',
      'Flow-ზე გამოქვეყნებული workspace ვებ-ფორმად იხსნება — კოდის გარეშე.',
    ],
    en: [
      'Published Parameters (folder, distance, CRS) turn a workspace into a tool.',
      'Command line: fme workspace.fmw --DIST 500 --SRC_FOLDER data/',
      'Schedule: Windows Task Scheduler or cron; on the server — FME Flow Automations / Schedules.',
      'A workspace published on Flow opens as a web form — no code needed.',
    ],
    tip: {
      ka: 'აქ მთავრდება „სკრიპტი ჩემს კომპზე“ და იწყება გუნდური ინფრასტრუქტურა.',
      en: 'This is where “a script on my computer” ends and team infrastructure begins.',
    },
    task: {
      ka: 'რომელი 2 პარამეტრი გახდებოდა სასარგებლო თქვენს workspace-ში?',
      en: 'Which 2 parameters would be useful in your workspace?',
    },
  },
  {
    id: 'P12',
    title: { ka: 'შეცდომების პოვნა (debug)', en: 'Finding mistakes (debugging)' },
    chain: ['Visual Preview', 'Feature Caching', 'Run To This', 'Inspector / Logger'],
    ka: [
      'Feature Caching ჩართეთ და ბლოკზე მარჯვენა ღილაკით აირჩიეთ „Run To This“.',
      'მწვანე ნიშანი ბლოკზე = feature-ები ჩანს; ლუპა = გახსენი Data Inspector-ში.',
      'Inspector — საკონტროლო წერტილი ნებისმიერ ადგილას; Logger — წერს შეტყობინებას ლოგში.',
      'Translation Log: წაიკითხეთ ზემოდან — პირველი შეცდომა ხშირად ყველაფერს ხსნის.',
    ],
    en: [
      'Turn on Feature Caching and right-click a block → “Run To This”.',
      'A green mark on a block = features available; the magnifier = open in the Data Inspector.',
      'Inspector — a checkpoint anywhere; Logger — writes a message to the log.',
      'Translation Log: read from the top — the first error often explains everything.',
    ],
    tip: {
      ka: 'ბლოკები დაასახელეთ (Bookmarks, Annotations), რომ სქემა 3 თვის შემდეგაც გასაგები იყოს.',
      en: 'Label your blocks (Bookmarks, Annotations) so the diagram is still readable in 3 months.',
    },
    task: {
      ka: 'განზრახ გააფუჭეთ CRS და იპოვეთ, სად გაქრა feature-ები.',
      en: 'Deliberately break the CRS and find where the features disappear.',
    },
  },
];

// ---------- REFERENCE ----------
export const cheat = [
  ['Creator', { ka: 'ქმნის ცარიელ feature-ს', en: 'creates an empty feature' }],
  ['AttributeManager', { ka: 'ველების გადარქმევა/წაშლა/შექმნა', en: 'rename / remove / create fields' }],
  ['AttributeCreator', { ka: 'ახალი ველი ფორმულით', en: 'new field from a formula' }],
  ['Tester', { ka: 'ფილტრი პირობით (Passed/Failed)', en: 'condition filter (Passed/Failed)' }],
  ['Reprojector', { ka: 'CRS-ის შეცვლა', en: 'change CRS' }],
  ['CoordinateSystemSetter', { ka: 'CRS-ის მინიჭება (გარეშე გადაყვანის)', en: 'assign CRS (no conversion)' }],
  ['Clipper', { ka: 'ჭრა პოლიგონით', en: 'clip with a polygon' }],
  ['Buffer', { ka: 'ბუფერული ზონა', en: 'buffer zone' }],
  ['Dissolver', { ka: 'პოლიგონების გაერთიანება', en: 'merge polygons' }],
  ['Aggregator', { ka: 'ობიექტების დაჯგუფება', en: 'group features' }],
  ['FeatureMerger', { ka: 'ატრიბუტების მიბმა გასაღებით', en: 'join attributes by key' }],
  ['Joiner', { ka: 'Left/Inner/Full join', en: 'Left/Inner/Full join' }],
  ['SpatialFilter', { ka: 'სივრცითი ფილტრი (კვეთა, შიგნით)', en: 'spatial filter (intersects, within)' }],
  ['SpatialRelator', { ka: 'სივრცითი ურთიერთობა ატრიბუტებში', en: 'spatial relation into attributes' }],
  ['AreaCalculator', { ka: 'ფართობი', en: 'area' }],
  ['LengthCalculator', { ka: 'სიგრძე', en: 'length' }],
  ['StatisticsCalculator', { ka: 'ჯამი, საშუალო, მინ/მაქს', en: 'sum, mean, min/max' }],
  ['Sorter', { ka: 'დახარისხება', en: 'sort' }],
  ['DuplicateFilter', { ka: 'დუბლიკატების მოშორება', en: 'remove duplicates' }],
  ['GeometryValidator', { ka: 'გეომეტრიის შემოწმება', en: 'validate geometry' }],
  ['HTTPCaller', { ka: 'ვებ-მოთხოვნა (API)', en: 'web request (API)' }],
  ['PythonCaller', { ka: 'საკუთარი Python კოდი', en: 'your own Python code' }],
  ['Inspector', { ka: 'შუალედური შემოწმება', en: 'intermediate check' }],
  ['Logger', { ka: 'შეტყობინება ლოგში', en: 'message to the log' }],
];

export const resources = [
  ['FME Academy (free training)', 'https://academy.safe.com/'],
  ['FME Accelerator — 90 min intro', 'https://academy.safe.com/fme-accelerator'],
  ['Integrate Data with the FME Platform', 'https://academy.safe.com/path/integrate-data-with-the-fme-platform'],
  ['FME Form Basic', 'https://academy.safe.com/path/fme-form-basic'],
  ['FME Form Advanced', 'https://academy.safe.com/path/fme-form-advanced'],
  ['FME Flow Authoring', 'https://academy.safe.com/page/fme-flow-authoring'],
  ['FMEData — sample data & workspaces', 'https://github.com/safesoftware/FMEData/'],
  ['FME Training Terms of Use', 'https://www.safe.com/legal/#fme-training-terms-of-use'],
  ['FME Community / Hub', 'https://community.safe.com/ · https://hub.safe.com/'],
  ['GIS-Edu-Georgia', 'https://github.com/GIS-Edu-Georgia'],
];

export const quiz = [
  {
    q: { ka: 'რას ნიშნავს ETL?', en: 'What does ETL stand for?' },
    a: { ka: 'Extract – Transform – Load: წაიკითხე, გარდაქმენი, ჩაწერე. FME-ში: Reader → Transformers → Writer.', en: 'Extract – Transform – Load. In FME: Reader → Transformers → Writer.' },
  },
  {
    q: { ka: 'Clipper-მა ცარიელი შედეგი დააბრუნა. პირველი რა უნდა შევამოწმოთ?', en: 'Clipper returned an empty result. What do we check first?' },
    a: { ka: 'ორივე მონაცემის CRS. თუ განსხვავდება — Reprojector.', en: 'The CRS of both datasets. If they differ — a Reprojector.' },
  },
  {
    q: { ka: 'რა უპირატესობა აქვს workspace-ს ხელით QGIS ნაბიჯებთან შედარებით?', en: 'What is the advantage of a workspace over manual QGIS steps?' },
    a: { ka: 'გამეორებადობა: იგივე სქემა ახალ მონაცემებზე ერთი ღილაკით ან ავტომატურად გაეშვება.', en: 'Repeatability: the same diagram re-runs on new data with one click or automatically.' },
  },
  {
    q: { ka: 'ერთი ფაილის SHP→GeoJSON გადასაყვანად რომელ ხელსაწყოს აირჩევდით?', en: 'To convert one SHP to GeoJSON, which tool would you choose?' },
    a: { ka: 'ogr2ogr ან QGIS ხშირად საკმარისია; FME ღირს, როცა ნაკადი რთულია ან გამეორებადი.', en: 'ogr2ogr or QGIS is often enough; FME pays off when the flow is complex or repeated.' },
  },
];

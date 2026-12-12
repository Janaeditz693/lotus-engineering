export const company = {
  name: 'Lotus Engineering',
  phone: '+91 98802 66497',
  tel: '+919880266497',
  email: 'lotusengineering04@gmail.com',
  street: 'No. 90, Kachohalli Main Road, Annapoorneshwari Industrial Estate, near Sai Baba Temple',
  locality: 'Machohalli Village, Bengaluru',
  region: 'Karnataka',
  pin: '560091',
  justdial: 'https://www.justdial.com/Bangalore/Lotus-Engineering-Near-Sai-Baba-Temple-Magadi-Main-Road-Machohalli/080PXX80-XX80-140901130708-Y7N8_BZDET',
};

export const categories = ['Air movement', 'Exhaust & filtration', 'MS fabrication'];

export const products = [
  {
    slug: 'centrifugal-fans', name: 'Centrifugal fans', category: 'Air movement', icon: 'fan', image: 'lotus-centrifugal-fan-hero',
    title: 'Industrial Centrifugal Fans & Exhaust Blowers in Bengaluru',
    summary: 'Industrial centrifugal fans for ducted exhaust and ventilation, selected around your airflow and static pressure requirements.',
    application: 'Ducted exhaust, process ventilation and air movement through hoods or filters.',
    introduction: 'A centrifugal fan draws air in through the centre of an impeller and discharges it through the scroll housing. In a ducted system, choose the fan for the airflow it must deliver at the system’s required pressure. Lotus Engineering manufactures industrial centrifugal fans and can quote against a specified duty point or review the information available for your application.',
    inputs: [
      ['Design airflow', 'Required volume in CFM or m³/h and the number of pickup points.'],
      ['Design static pressure', 'Pressure at the required airflow in Pa or mm water column. Include resistance from hoods, ducts, bends and filters.'],
      ['Air conditions', 'Operating temperature, dust or moisture, and any other characteristics of the air stream.'],
      ['Installation and motor', 'Existing flanges, inlet and discharge orientation, available footprint, operating hours and site power supply.'],
    ],
    questions: [
      ['Can I select a centrifugal fan by motor horsepower alone?', 'Use the required airflow and static pressure together as the starting point. Ask for the selected fan curve and check the intended duty point before confirming the motor and configuration.'],
      ['What if I do not know the static pressure?', 'Share the duct dimensions and approximate lengths, bends, pickup hoods, filters and outlet layout. These details help identify what information is needed to estimate the system resistance.'],
      ['How do I ask for a replacement fan?', 'Send the existing nameplate, inlet and outlet dimensions, mounting points, rotation and discharge orientation, plus the required operating conditions. Photos and an outline drawing are especially helpful.'],
    ],
  },
  {
    slug: 'axial-flow-fans', name: 'Axial flow fans', category: 'Air movement', icon: 'fan', image: 'lotus-axial-fans',
    title: 'Industrial Axial Flow Fans in Bengaluru',
    summary: 'Air movement for ventilation openings and applications with relatively low system resistance.',
    application: 'General ventilation, wall openings and short, low-resistance air paths.',
    introduction: 'An axial flow fan moves air along the axis of its blades. It is commonly considered for general ventilation or short airflow paths with relatively low resistance. Share the installation conditions and the required duty so Lotus Engineering can review the fit.',
    inputs: [
      ['Airflow and pressure', 'Target airflow plus expected resistance from screens, louvers or short duct runs.'],
      ['Mounting', 'Opening dimensions, wall or frame details, and direction of airflow.'],
      ['Environment', 'Ambient temperature, indoor or outdoor exposure, and site electrical supply.'],
      ['Accessories', 'Guard, shutter or mounting frame requirements to include in the quote.'],
    ],
    questions: [
      ['When should I consider axial instead of centrifugal?', 'Axial fans are often considered for general ventilation with a short or open air path. If the system includes long ducts, bends or filters, compare fan performance at the required airflow and pressure before selecting a type.'],
      ['What dimensions should I measure for a wall-mounted unit?', 'Provide the clear opening width and height or diameter, wall thickness, frame or bolt details, and space available on both sides.'],
    ],
  },
  {
    slug: 'bag-filters', name: 'Bag filters', category: 'Exhaust & filtration', icon: 'filter', image: 'duct', imageMode: 'diagram',
    title: 'Industrial Bag Filters for Dust Collection in Bengaluru',
    summary: 'Bag filtration equipment for separating suitable dry particulate from a moving air stream.',
    application: 'Dry dust collection enquiries where the process, dust and airflow are defined.',
    introduction: 'A bag filter uses fabric media to capture dust carried in an air stream. Selection begins with the process airflow and dust characteristics. Share the space available and the proposed approach to cleaning and collecting dust so the scope can be reviewed.',
    inputs: [
      ['Process and dust', 'Dust type, expected loading, particle size if known, and moisture or temperature.'],
      ['System airflow', 'Design flow and allowable pressure drop, if specified.'],
      ['Layout and access', 'Inlet and outlet positions, access for media changes and space for dust discharge.'],
      ['Required scope', 'Whether you need the filter unit, connections, supporting steelwork or an integrated exhaust enquiry.'],
    ],
    questions: [
      ['What should I share for a bag filter quote?', 'Provide the source and properties of the dust, airflow, operating hours, available space, and any customer-specified media or performance criteria.'],
      ['Can I enquire about a fan and bag filter together?', 'Yes. Include both in your enquiry and identify any ducting or other equipment so the filter’s pressure drop can be considered when discussing the fan duty.'],
    ],
  },
  {
    slug: 'roof-extractors', name: 'Roof extractor systems', category: 'Exhaust & filtration', icon: 'duct', image: 'duct',
    title: 'Industrial Roof Extractor Systems in Bengaluru',
    summary: 'Roof-level exhaust equipment for industrial buildings and workshop ventilation enquiries.',
    application: 'Factory roofs, workshop ventilation and roof-level discharge.',
    introduction: 'A roof extractor discharges air at roof level. The practical requirements include the target airflow, mounting conditions, weather exposure and a path for replacement air. Provide roof drawings or photos and indicate whether the unit connects to ducting.',
    inputs: [
      ['Roof profile', 'Roof type and slope, opening or curb dimensions, and access restrictions.'],
      ['Ventilation duty', 'Ventilation objective, target airflow and any duct resistance.'],
      ['Discharge and weather', 'Cowl or weather protection requirements and discharge location.'],
      ['Project scope', 'Supply, connection work or erection to be assessed for the site.'],
    ],
    questions: [
      ['What roof information helps with a quote?', 'Send roof drawings or photos, the roof pitch and profile, opening dimensions, proposed location, and available access. Include requirements for flashing or a cowl if these have been specified.'],
      ['Can a roof extractor connect to existing ducting?', 'Share the existing duct size, orientation and mounting conditions. The connection and fan selection can then be discussed against the actual layout.'],
    ],
  },
  {
    slug: 'kitchen-fume-exhaust', name: 'Kitchen fume exhaust systems', category: 'Exhaust & filtration', icon: 'duct', image: 'duct',
    title: 'Commercial Kitchen Fume Exhaust Systems in Bengaluru',
    summary: 'Exhaust system enquiries for commercial kitchen hoods, duct routes and discharge connections.',
    application: 'Commercial kitchens where the hood, duct route and discharge need to be coordinated.',
    introduction: 'A kitchen exhaust system captures air from a cooking area and carries it through ducting to a discharge point. An enquiry should identify the cooking line, hood dimensions, grease filtration, duct route and how replacement air will be supplied.',
    inputs: [
      ['Cooking line and hood', 'Appliance types, hood dimensions and number of extraction points.'],
      ['Duct route', 'Run length, bends, vertical rise, constraints and proposed outlet.'],
      ['System interfaces', 'Grease filtration, replacement air and access for cleaning.'],
      ['Project scope', 'New installation, replacement components or connection to existing equipment.'],
    ],
    questions: [
      ['Can I request an exhaust upgrade for an existing kitchen?', 'Yes. Send photos and dimensions of the existing hood and ducts, the fan nameplate if available, and a description of the issue or changes to the cooking line.'],
      ['What is needed before confirming the scope?', 'Agree on the hood and duct layout, discharge location and service access. Include any project-specific fire, building or landlord requirements supplied by your project team.'],
    ],
  },
  {
    slug: 'ms-tanks', name: 'Mild steel tanks', category: 'MS fabrication', icon: 'tank', image: 'fabrication',
    title: 'Custom Mild Steel Tank Fabrication in Bengaluru',
    summary: 'Mild steel tank fabrication enquiries based on intended use, dimensions and connection details.',
    application: 'Drawing-led mild steel tanks, with dimensions and fabrication scope agreed per project.',
    introduction: 'For a mild steel tank enquiry, specify what the tank will hold and the conditions it will operate under. Share the dimensions, openings and any project requirements for material, finish and inspection before requesting a quote.',
    inputs: [
      ['Contents and service', 'What the tank will hold, the required capacity, temperature and operating conditions.'],
      ['Dimensions and material', 'Length, width and height or diameter, plus material grade and plate thickness if specified.'],
      ['Connections and supports', 'Inlet, outlet, drain, access openings and support or lifting details on the drawing.'],
      ['Finish and inspection', 'Coating, surface preparation and any inspection or testing requirements to include.'],
    ],
    questions: [
      ['What do I need for a custom MS tank quotation?', 'Send a drawing or dimensioned sketch, the intended contents, capacity, connection details and finish requirements. Mention quantity and the delivery location.'],
      ['Can I enquire with an approximate size?', 'Yes. Include the size and intended use. The final dimensions, material and acceptance requirements can be agreed before order confirmation.'],
    ],
  },
  {
    slug: 'custom-ms-fabrication', name: 'Custom MS fabrication', category: 'MS fabrication', icon: 'steel', image: 'fabrication',
    title: 'Custom Mild Steel Fabrication in Bengaluru',
    summary: 'Made-to-drawing mild steel components, supports and fit-up work for industrial projects.',
    application: 'Steel stands, frames, supports, plates and custom parts based on your drawings.',
    introduction: 'Lotus Engineering takes on general mild steel fabrication alongside its airflow work. Use this page for drawing-led enquiries covering steel stands, support frames, plates and custom assemblies. Existing equipment dimensions and interface points are useful where parts must fit an installation.',
    inputs: [
      ['Drawing and quantity', 'Latest drawing or sketch with revision, finished dimensions, quantities and tolerances.'],
      ['Material and finish', 'Mild steel grade, thickness, section sizes and paint or other finish if specified.'],
      ['Interfaces', 'Mounting holes, flange sizes, weld requirements and assembly or fit-up details.'],
      ['Delivery and site', 'Destination, handling constraints and whether on-site alteration or erection is in scope.'],
    ],
    questions: [
      ['Can Lotus Engineering quote from a customer drawing?', 'Yes. Share the latest drawing, quantities, material specification, finish and delivery location. Highlight any fit-critical dimensions and inspection requirements.'],
      ['Can I discuss an alteration to an existing stand or connection?', 'Include photos, the existing dimensions, the required alteration and site access details so the work can be scoped.'],
    ],
  },
  {
    slug: 'dust-collectors', name: 'Industrial dust collectors', category: 'Exhaust & filtration', icon: 'filter', imageMode: 'diagram',
    title: 'Industrial Dust Collectors in Bengaluru',
    summary: 'Mild steel dust collection equipment for industrial extraction enquiries.',
    application: 'Collecting dust from process equipment or workshop extraction points.',
    introduction: 'The Lotus Engineering catalogue on Justdial lists a mild steel dust collector with an 80 L collection capacity and a 2.2 kW motor. Share your process details to confirm the configuration for your application.',
    inputs: [
      ['Dust source', 'Process, dust type and the number of extraction points.'],
      ['Airflow and ducting', 'Required airflow, duct layout and system resistance if known.'],
      ['Collection and access', 'Required collection capacity, available space and access for emptying the unit.'],
    ],
    questions: [
      ['What are the specifications of the listed Lotus Engineering dust collector?', 'The Justdial listing shows mild steel construction, 80 L collection capacity and 2.2 kW power for the listed unit. Confirm the configuration with Lotus Engineering when enquiring.'],
      ['Can I enquire about a dust collector for an existing extraction system?', 'Yes. Share the current duct layout, pickup points, available space and the process that generates dust.'],
    ],
  },
  {
    slug: 'industrial-scrubbers', name: 'Industrial scrubbers', category: 'Exhaust & filtration', icon: 'filter', image: 'lotus-industrial-scrubber',
    title: 'Industrial Exhaust Scrubbers in Bengaluru',
    summary: 'Industrial scrubber fabrication for ducted exhaust projects. Share your process and layout for a project-specific quote.',
    application: 'Industrial exhaust projects that specify a scrubber or require a replacement unit.',
    introduction: 'This Lotus Engineering scrubber has a cylindrical housing with an upper duct connection and lower piping. For a replacement or a new fabrication enquiry, share the process details, the available space and any drawings or treatment requirements you have.',
    inputs: [
      ['Process exhaust', 'Process name, gas stream characteristics, temperature and design airflow, if known.'],
      ['Treatment requirements', 'What the system needs to capture and any performance requirements provided by your engineering team.'],
      ['Layout and connections', 'Available footprint, height, duct sizes and any piping or drain connection details.'],
    ],
    questions: [
      ['What should I send for a scrubber quote?', 'Send the process details, known airflow, treatment requirements and a drawing or layout. For a replacement, include photos and connection dimensions for the existing unit.'],
    ],
  },
];

export const commonQuestions = [
  ['What does Lotus Engineering manufacture?', 'Lotus Engineering manufactures centrifugal fans, axial flow fans, bag filters, industrial dust collectors, roof extractors and kitchen fume exhaust systems. It also takes on mild steel fabrication such as tanks and drawing-led components.'],
  ['What should I include in a quote request?', 'Include the product or service, application, quantity and delivery location. For airflow equipment, share airflow and static pressure if available. For fabrication, send a dimensioned drawing, material and finish requirements.'],
  ['Where is Lotus Engineering located?', 'Lotus Engineering is at No. 90, Annapoorneshwari Industrial Estate, Kachohalli Main Road, near Sai Baba Temple in Machohalli Village, Bengaluru 560091.'],
];

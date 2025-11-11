import { Card } from "@/components/ui/card"
import {
  AlertCircle,
  Shield,
  CheckCircle,
  BookOpen,
  Wind,
  Cloud,
  Droplets,
  Sun,
  Building,
  Flame,
  Zap,
} from "lucide-react"
import FireAnimation from "@/components/animations/fire-animation"
import TornadoAnimation from "@/components/animations/tornado-animation"
import FloodAnimation from "@/components/animations/flood-animation"
import EarthquakeAnimation from "@/components/animations/earthquake-animation"
import LightningAnimation from "@/components/animations/lightning-animation"
import WindAnimation from "@/components/animations/wind-animation"
import LandslideAnimation from "@/components/animations/landslide-animation"
import VolcanicEruption from "@/components/animations/volcanic-eruption"
import TsunamiAnimation from "@/components/animations/tsunami"

export default function DisasterPreparedness() {
  const stormSignals = [
    {
      signal: "Signal No. 1",
      leadTime: "36 hours",
      windSpeed: "30-60 kph",
      conditions: "Intermittent rains expected",
      impacts: [
        "Twigs and branches of small trees may be broken",
        "Some banana plants may be tilted or uprooted",
        "Some houses of very light materials may be partially unroofed",
        "Rice crops in flowering stage may suffer significant damage",
      ],
    },
    {
      signal: "Signal No. 2",
      leadTime: "24-36 hours",
      windSpeed: "60-100 kph",
      conditions: "Moderate winds and rains",
      impacts: [
        "Many coconut trees may be broken",
        "Banana plants may be significantly damaged",
        "Light material houses may be partially unroofed",
        "Damage to structures of light construction expected",
      ],
    },
    {
      signal: "Signal No. 3",
      leadTime: "18 hours",
      windSpeed: "100-185 kph",
      conditions: "Strong winds expected",
      impacts: [
        "Many coconut trees may be broken or destroyed",
        "Almost all banana plants may be downed",
        "Rice and corn crops may suffer heavy losses",
        "Majority of light material houses may be unroofed or destroyed",
        "Widespread disruption of electrical and communication services",
      ],
    },
    {
      signal: "Signal No. 4",
      leadTime: "12 hours",
      windSpeed: "Above 185 kph",
      conditions: "Very intense typhoon",
      impacts: [
        "Severe and widespread damage expected",
        "Destructive winds capable of major structural damage",
        "Significant agricultural losses",
        "Complete disruption of infrastructure and services",
      ],
    },
  ]

  const disasterTypes = [
    {
      id: "earthquake",
      title: "Earthquake",
      icon: AlertCircle,
      color: "red",
      animation: EarthquakeAnimation,
      description:
        "A sudden, rapid shaking of the Earth caused by the breaking and shifting of rock beneath the Earth's surface.",
      philippinesInfo:
        "The Philippines lies between 2 major tectonic plates and has experienced approximately 70-75 damaging earthquakes annually worldwide, with 41 states and territories at moderate to high risk. Earthquakes in the Philippines can occur at any time without warning.",
      preparationTips: [
        "Pick 'safe places' in each room - under sturdy tables or against interior walls away from windows",
        "Practice 'drop, cover, and hold-on' at least twice a year",
        "Talk with your insurance agent about earthquake protection and coverage",
        "Bolt bookcases, china cabinets, and tall furniture to wall studs",
        "Store weed killers, pesticides, and flammable products in secure closed cabinets",
        "Check if your house is bolted to its foundation",
        "Have buildings evaluated by professional structural engineers",
      ],
      duringDisaster: [
        "DROP, COVER, and HOLD-ON immediately - move only a few steps to nearby safe place",
        "If in bed, hold on and stay there, protecting your head with a pillow",
        "If outdoors, move away from buildings, trees, streetlights, and power lines",
        "If driving, pull over to a clear location and stay with seatbelt fastened",
        "Avoid windows - they can shatter with great force",
        "Do NOT use elevators - use stairs if you must exit",
        "Stay indoors until shaking stops and it's safe to exit",
      ],
      afterDisaster: [
        "Check yourself for injuries first, then help others",
        "Put on long pants, long-sleeved shirt, sturdy shoes, and work gloves",
        "Look for and extinguish small fires - fire is most common hazard after earthquakes",
        "Do NOT turn off gas at main valve unless you smell gas or think it's leaking",
        "Open closet and cabinet doors cautiously - contents may have shifted",
        "Inspect your home for damage and get everyone out if unsafe",
        "Expect aftershocks - DROP, COVER, and HOLD-ON each time you feel one",
        "Stay out of damaged buildings and avoid disaster areas",
      ],
    },
    {
      id: "tsunami",
      title: "Tsunami",
      icon: Zap,
      color: "blue",
      animation: TsunamiAnimation,
      description:
        "Ocean waves produced by earthquakes or underwater landslides. The word means 'harbor wave' in Japanese. Tsunamis travel at speeds of 450-600 mph in open ocean and can reach heights over 100 feet.",
      philippinesInfo:
        "Tsunamis are most often generated by earthquake-induced movement of the ocean floor. Landslides, volcanic eruptions, and meteorites can also generate tsunamis. Areas at greatest risk are less than 25 feet above sea level and within one mile of shoreline. Most tsunami deaths are caused by drowning and associated flooding.",
      preparationTips: [
        "Learn if tsunamis have occurred in your area - contact local emergency management or Red Cross",
        "Know tsunami risk for your home, school, workplace, frequently visited locations",
        "Know height of your street above sea level and distance from coast",
        "Plan evacuation route reaching 100 feet above sea level or 2 miles inland within 15 minutes on foot",
        "Practice evacuation route at night and in bad weather",
        "Use NOAA Weather Radio with tone-alert feature to stay informed",
        "Talk to insurance agent - homeowners policies don't cover tsunami flooding",
        "Discuss tsunamis with family so everyone knows what to do if separated",
      ],
      duringDisaster: [
        "If you feel strong earthquake lasting 20+ seconds near coast: DROP, COVER, HOLD-ON first",
        "When shaking stops, gather family and evacuate quickly - tsunami may come within minutes",
        "Leave everything behind - move quickly to higher ground away from coast",
        "Avoid downed power lines, buildings, and bridges where heavy objects could fall",
        "When WATCH issued: locate family members, check Disaster Supplies Kit, be ready to evacuate",
        "When WARNING issued: evacuate immediately if in tsunami risk area",
        "Take your Disaster Supplies Kit when evacuating",
        "Get to higher ground as far inland as possible - don't try to watch the wave from beach",
      ],
      afterDisaster: [
        "Continue listening to NOAA Weather Radio for emergency information",
        "Help injured or trapped persons - give first aid and call for help",
        "Help neighbors needing assistance - infants, elderly, people with disabilities",
        "Use telephone only for emergencies - lines are frequently overwhelmed",
        "Stay out of buildings if waters remain around them - foundations can be undermined",
        "When re-entering buildings, use extreme caution - tsunami waters may have damaged them",
        "Wear sturdy shoes - most common injury after disaster is cut feet",
        "Do NOT assume danger over after one wave - tsunami is series of waves continuing for hours",
      ],
    },
    {
      id: "volcanic",
      title: "Volcanic Eruption",
      icon: Cloud,
      color: "orange",
      animation: VolcanicEruption,
      description: "The ejection of rock, ash, and gases from a volcano. The Philippines has several active volcanoes.",
      philippinesInfo: "Major active volcanoes include Mount Mayon, Mount Taal, and Mount Pinatubo.",
      preparationTips: [
        "Know if you live in a volcanic hazard zone",
        "Understand evacuation routes from your area",
        "Prepare respiratory protection (masks/filters)",
        "Keep emergency supplies including water and food",
        "Stay informed about volcanic alert levels",
      ],
      duringDisaster: [
        "Evacuate immediately if ordered",
        "Wear protective mask and clothing",
        "Stay indoors if evacuation not possible",
        "Close all doors and windows",
        "Avoid areas downwind of volcano",
      ],
      afterDisaster: [
        "Wait for all-clear before returning",
        "Wear masks when outdoors due to ash",
        "Clean roof and gutters of ash",
        "Seek medical attention for respiratory issues",
        "Document all damages",
      ],
    },
    {
      id: "flood",
      title: "Flood",
      icon: Droplets,
      color: "cyan",
      animation: FloodAnimation,
      description:
        "An overflow of water onto normally dry land. Floods are among the most frequent and costly natural disasters - as much as 90% of damage from natural disasters (excluding droughts) is caused by floods and debris flows.",
      philippinesInfo:
        "The Philippines experiences frequent flooding during monsoon seasons and typhoons. Most flash flooding is caused by slow-moving thunderstorms or heavy rains from hurricanes. Over 10 years (1988-1997), floods cost the nation average of 3.7 billion dollars annually with average 110 lives lost yearly, mostly from flash floods.",
      preparationTips: [
        "Learn about your area's flood risk and elevation above flood stage",
        "Contact local Red Cross, emergency management, or planning/zoning for flood risk information",
        "Talk to insurance agent about National Flood Insurance Program (NFIP) - homeowners policies don't cover flooding",
        "Use NOAA Weather Radio with tone-alert feature for updated emergency information",
        "Develop evacuation plan - everyone should know where to go",
        "Discuss floods with family so everyone knows what to do if separated",
        "Keep insurance policies and valuables in safe-deposit box",
        "Avoid building in floodplain unless you elevate and reinforce home",
      ],
      duringDisaster: [
        "Listen continuously to NOAA Weather Radio or battery-powered radio for emergency information",
        "If WATCH issued: be ready to respond quickly, fill bathtubs/bottles with clean water, bring outdoor items inside",
        "Move furniture and valuables to higher floors, turn off utilities at main power switch",
        "Fill car's gas tank - if power cut, stations may not operate for days",
        "If WARNING issued: evacuate immediately if in flood-prone area",
        "Do NOT attempt to drive through flowing streams - 2 feet water carries away most automobiles",
        "Climb to high ground and stay there - injuries from falling trees, lights, power lines, building debris",
        "Stay in vehicle with seatbelt if trapped by water - many deaths from trying to move stalled vehicles",
      ],
      afterDisaster: [
        "Seek medical care at nearest hospital - contaminated flood waters cause infections",
        "Avoid disaster areas - your presence may hamper rescue operations",
        "Listen to NOAA Weather Radio and return home only when authorities say safe",
        "Do NOT enter buildings before local officials say it's safe - hidden damage makes them unsafe",
        "Report broken utility lines to authorities immediately",
        "Avoid smoking inside buildings - confined areas with smoke cause fires",
        "Check for gas leaks - if you smell gas, open window and leave quickly",
        "Throw away food exposed to flood waters - can cause severe infections",
      ],
    },
    {
      id: "storm-surge",
      title: "Storm Surge",
      icon: Wind,
      color: "purple",
      animation: WindAnimation,
      description:
        "An abnormal rise in sea level during a storm, most commonly associated with typhoons and strong winds.",
      philippinesInfo: "Coastal areas of the Philippines are vulnerable to storm surge during typhoon season.",
      preparationTips: [
        "Understand storm surge risks for your area",
        "Prepare evacuation plans for coastal residents",
        "Stock emergency supplies",
        "Know safe shelter locations",
        "Monitor weather forecasts during storm season",
      ],
      duringDisaster: [
        "Evacuate to higher ground immediately",
        "Follow official evacuation orders",
        "Stay away from beaches and seawalls",
        "Secure property if time permits",
        "Avoid floodwaters",
      ],
      afterDisaster: [
        "Wait for all-clear to return",
        "Check for injuries and provide aid",
        "Document damages",
        "Be cautious of debris and contamination",
        "Report damages to authorities",
      ],
    },
    {
      id: "thunderstorm",
      title: "Thunderstorm",
      icon: Cloud,
      color: "yellow",
      animation: LightningAnimation,
      description: "A severe weather condition with thunder, lightning, heavy rain, and sometimes hail or tornadoes.",
      philippinesInfo:
        "Thunderstorms are common during monsoon seasons and can cause localized flooding, lightning strikes, and wind damage.",
      preparationTips: [
        "Monitor weather alerts and warnings",
        "Secure outdoor items that could be blown away",
        "Know where to shelter during storms",
        "Avoid outdoor activities during thunderstorms",
        "Keep emergency contact information accessible",
      ],
      duringDisaster: [
        "Stay indoors and away from windows",
        "Avoid using electrical appliances",
        "Do not use telephone unless emergency",
        "Stay away from metal objects",
        "If outdoors, seek shelter in a substantial building",
      ],
      afterDisaster: [
        "Check for injuries and damage",
        "Stay alert for flooding",
        "Report downed power lines",
        "Clean up debris safely",
        "Document damages for insurance",
      ],
    },
    {
      id: "tornado",
      title: "Tornado",
      icon: Wind,
      color: "red",
      animation: TornadoAnimation,
      description:
        "A violent rotating column of air extending from a thunderstorm to the ground, capable of causing severe damage.",
      philippinesInfo:
        "While less common than typhoons, tornadoes can occur during severe thunderstorms in the Philippines.",
      preparationTips: [
        "Know the difference between tornado watch and warning",
        "Identify shelter areas in your home or building",
        "Practice tornado drills with family",
        "Keep emergency supplies accessible",
        "Monitor weather conditions",
      ],
      duringDisaster: [
        "Move to a safe room or basement immediately",
        "Get under a sturdy table or desk",
        "Cover yourself with mattresses or blankets",
        "Stay away from windows and exterior walls",
        "If outside, lie flat in a ditch or low-lying area",
      ],
      afterDisaster: [
        "Check for injuries and provide first aid",
        "Wear sturdy shoes while checking property",
        "Be cautious of debris and electrical hazards",
        "Document all damages",
        "Contact insurance company",
      ],
    },
    {
      id: "landslide",
      title: "Landslide",
      icon: AlertCircle,
      color: "brown",
      animation: LandslideAnimation,
      description:
        "A rapid movement of a mass of rock, debris, or earth down a slope, often triggered by heavy rainfall or earthquakes.",
      philippinesInfo:
        "Mountainous and hilly regions of the Philippines are prone to landslides, especially during monsoon seasons.",
      preparationTips: [
        "Know if your area is prone to landslides",
        "Avoid building on steep slopes",
        "Maintain hillsides with proper drainage",
        "Plant vegetation to stabilize slopes",
        "Keep emergency supplies ready",
      ],
      duringDisaster: [
        "Evacuate if instructed",
        "Move away from steep slopes",
        "Stay out of landslide areas",
        "Listen to emergency broadcasts",
        "Avoid flooded areas",
      ],
      afterDisaster: [
        "Check for injuries",
        "Stay out of affected areas",
        "Avoid landslide debris",
        "Help locate missing persons",
        "Document damages",
      ],
    },
   
    {
      id: "structure-collapse",
      title: "Structure Collapse",
      icon: Building,
      color: "slate",
      animation: EarthquakeAnimation,
      description:
        "The failure and collapse of buildings or structures due to poor construction, age, or natural disasters.",
      philippinesInfo:
        "Structure collapses can occur due to earthquakes, inadequate construction standards, or age-related deterioration.",
      preparationTips: [
        "Ensure buildings meet safety codes",
        "Regular structural inspections",
        "Secure non-structural items",
        "Know safe spots in buildings",
        "Maintain emergency supplies",
      ],
      duringDisaster: [
        "Protect head and neck immediately",
        "Try to create an air pocket",
        "Use whistles to signal for help",
        "Do not shout unless absolutely necessary",
        "Stay as calm as possible",
      ],
      afterDisaster: [
        "Rescue and provide first aid",
        "Search systematically for survivors",
        "Avoid entering unstable structures",
        "Document damages",
        "Report to authorities",
      ],
    },
    {
      id: "fire",
      title: "Fire",
      icon: Flame,
      color: "red",
      animation: FireAnimation,
      description:
        "An uncontrolled spread of fire, which is the leading cause of death for children under 15 at home and the fifth leading unintentional cause of injury and death in the United States.",
      philippinesInfo:
        "Home fire is the most frequent and devastating disaster in residential areas. Roughly 80% of fire deaths occur where people sleep. The leading cause of death in fire is asphyxiation (3 to 1 ratio over burns). Fire consumes oxygen while increasing deadly carbon monoxide and toxic gases.",
      preparationTips: [
        "Install smoke alarms outside each sleeping area and on each floor - cuts death risk nearly in half",
        "Draw floor plan with TWO fire escape routes marked for each room",
        "Consider escape ladders for second/third floor bedrooms",
        "Make burglar bars and locks easy to open from inside",
        "Select safe outside meeting place for family to gather after escape",
        "Conduct home fire drill at least twice a year with all household members",
        "Practice crawling low under smoke during drills",
        "Learn emergency number for local fire department",
      ],
      duringDisaster: [
        "Get out as quickly and safely as possible - don't waste time searching for belongings",
        "If stove fire starts, slide lid over burning pan and turn off burner",
        "Feel door with back of hand before opening - if cool with no smoke, open slowly",
        "If you see smoke/fire beyond door, close it and use second exit",
        "If escape route is filled with smoke, use your second way out",
        "Crawl low under smoke to exit - poisonous gases rise, better air is at 1-2 feet above ground",
        "Close doors behind you as you escape to delay fire spread",
        "If trapped, stay in room with door closed, open window for ventilation, hang sheet outside",
      ],
      afterDisaster: [
        "Give first aid where needed - cool and cover burns to reduce further injury",
        "Stay out of fire-damaged homes until fire authorities say it's safe",
        "Check all wiring and utilities are safe before using them",
        "Discard food exposed to heat, smoke, or soot",
        "Contact insurance agent and don't discard damaged goods until inventory taken",
        "Save receipts for money spent relating to fire loss",
        "Do not smoke inside buildings - smoking in confined areas causes fires",
        "Watch for loose plaster, drywall, and ceilings that could fall",
      ],
    },
    {
      id: "typhoon",
      title: "Typhoon / Tropical Cyclone",
      icon: Wind,
      color: "purple",
      animation: TornadoAnimation,
      description:
        "A type of tropical cyclone - a general term for a circulating weather system over tropical waters. In the Northern Hemisphere they circulate counter-clockwise and can develop very strong winds and heavy rainfall.",
      philippinesInfo:
        "The Philippines is vulnerable to typhoons due to its location in the Pacific typhoon belt. Of 20 tropical storms yearly on average, 10 become typhoons. Typhoons are powered by heat from the sea and can produce torrential rains causing flooding, storm surge, and wind damage.",
      preparationTips: [
        "Know the risk in your area and evacuation routes",
        "Know where emergency shelters are located",
        "Follow your Family Disaster Preparedness Plan",
        "If in mobile home, ensure tie-downs are secure",
        "Have supply of cash and move 'Grab and Go' packs near door",
        "Put pets in carriers or locked rooms so they don't run off",
        "Check outside for lawn furniture or lightweight objects that could become projectiles",
        "Turn refrigerator and freezer to highest setting before storm - they'll stay cold longer if power cuts",
      ],
      duringDisaster: [
        "When WATCH is issued: listen to radio/news, fuel vehicles, check evacuation routes",
        "When WARNING is issued: finish preparations, evacuate immediately if instructed, notify family",
        "Stay indoors in interior rooms away from doors and windows",
        "Turn off utilities if instructed - utilities like water and gas should be off",
        "Turn off propane tanks and unplug small appliances",
        "Fill bathtubs and containers with water in case service is disrupted",
        "Close all internal doors and brace external doors",
        "Be aware of storm eye - winds will reverse and return to typhoon strength very quickly",
      ],
      afterDisaster: [
        "Listen to radio/local news - wait until area declared safe before returning",
        "Avoid bridges and washed out roads",
        "Do not drive/walk through water more than 6 inches deep - can still sweep you away",
        "Avoid standing water - downed power lines may have charged it electrically",
        "Check utilities before using them - do not drink tap water until checked for bacteria",
        "Check for broken glass, fallen trees, and downed power lines near children's stops, trash areas",
        "Help isolated family members, neighbors, and elderly with special needs",
        "Document damages with photos for insurance claims",
      ],
    },
  ]

  return (
    <main className="min-h-screen">
      <section className="bg-gradient-to-r from-slate-900 via-slate-800 to-amber-600 text-white py-16 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-5xl font-bold mb-4">Disaster Preparedness Plan</h1>
          <p className="text-xl text-slate-100">
            Comprehensive resources and guidelines to help you prepare for all types of natural disasters
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16">
            <h2 className="text-4xl font-bold mb-4">Understanding Natural Disasters in the Philippines</h2>
            <p className="text-lg text-slate-600 mb-8">
              The Philippines is frequently subjected to various natural hazards due to its geographical location and
              physical environment. These hazards bring damage to life and property and disrupt the economy. However,
              their disastrous effects can be significantly mitigated through proper understanding, hazard mapping,
              vulnerability analysis, and advance preparation.
            </p>

            <div className="grid md:grid-cols-2 gap-8">
              <Card className="p-8 border-l-4 border-amber-600 bg-stone-50 hover:border-r-4 hover:border-r-amber-600 transition-all duration-300 hover:shadow-lg">
                <Cloud className="h-10 w-10 text-amber-600 mb-4" />
                <h3 className="text-xl font-bold mb-3">Why Preparedness Matters</h3>
                <p className="text-slate-600">
                  While disasters cannot always be prevented, their disastrous effects can be significantly mitigated
                  through proper hazard mapping, vulnerability analysis, and advance preparation with community
                  involvement.
                </p>
              </Card>

              <Card className="p-8 border-l-4 border-amber-600 bg-stone-50 hover:border-r-4 hover:border-r-amber-600 transition-all duration-300 hover:shadow-lg">
                <AlertCircle className="h-10 w-10 text-amber-600 mb-4" />
                <h3 className="text-xl font-bold mb-3">Early Warning Systems</h3>
                <p className="text-slate-600">
                  Early warning and early action are at the heart of disaster preparedness efforts. Understanding risks
                  and taking preventive measures helps reduce damage and protect lives.
                </p>
              </Card>
            </div>
          </div>

          <div className="mb-16">
            <h2 className="text-4xl font-bold mb-12">Public Storm Warning Signals (Typhoons)</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {stormSignals.map((signal, idx) => (
                <Card
                  key={idx}
                  className="p-8 border-l-4 border-amber-600 hover:border-r-4 hover:border-r-amber-600 transition-all duration-300 hover:shadow-lg bg-white"
                >
                  <div className="mb-6">
                    <h3 className="text-2xl font-bold text-amber-600 mb-2">{signal.signal}</h3>
                    <div className="flex gap-4 text-sm">
                      <div>
                        <p className="text-slate-500">Lead Time</p>
                        <p className="font-semibold text-slate-900">{signal.leadTime}</p>
                      </div>
                      <div>
                        <p className="text-slate-500">Wind Speed</p>
                        <p className="font-semibold text-slate-900">{signal.windSpeed}</p>
                      </div>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h4 className="font-semibold text-slate-900 mb-2">Meteorological Conditions</h4>
                    <p className="text-sm text-slate-600">{signal.conditions}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-slate-900 mb-3">Expected Impacts</h4>
                    <ul className="space-y-2">
                      {signal.impacts.map((impact, i) => (
                        <li key={i} className="flex gap-2 text-sm text-slate-600">
                          <Wind className="h-4 w-4 text-amber-600 flex-shrink-0 mt-0.5" />
                          <span>{impact}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-12">Disaster Types & Preparedness</h2>

          <div className="space-y-16">
            {disasterTypes.map((disaster) => {
              const AnimationComponent = disaster.animation
              return (
                <div key={disaster.id} className="bg-white rounded-lg overflow-hidden">
                  <div className="relative h-32 md:h-48 bg-gradient-to-b from-slate-100 to-slate-50 overflow-hidden border-b-2 border-amber-200">
                    {AnimationComponent && <AnimationComponent />}
                  </div>

                  <div className="border-l-4 border-amber-600 p-8 md:p-12">
                    <h3 className="text-3xl font-bold text-slate-900 mb-2">{disaster.title}</h3>
                    <p className="text-lg text-amber-600 mb-6 font-semibold">What it is</p>
                    <p className="text-slate-600 mb-6">{disaster.description}</p>

                    {disaster.philippinesInfo && (
                      <>
                        <p className="text-lg text-amber-600 mb-2 font-semibold">In the Philippines</p>
                        <p className="text-slate-600 mb-8">{disaster.philippinesInfo}</p>
                      </>
                    )}

                    <div className="grid md:grid-cols-3 gap-8">
                      <div>
                        <h4 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                          <Shield className="h-5 w-5 text-amber-600" />
                          Before
                        </h4>
                        <ul className="space-y-3">
                          {disaster.preparationTips.map((tip, i) => (
                            <li key={i} className="flex gap-3 text-sm text-slate-600">
                              <CheckCircle className="h-4 w-4 text-amber-600 flex-shrink-0 mt-0.5" />
                              <span>{tip}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                          <AlertCircle className="h-5 w-5 text-amber-600" />
                          During
                        </h4>
                        <ul className="space-y-3">
                          {disaster.duringDisaster.map((action, i) => (
                            <li key={i} className="flex gap-3 text-sm text-slate-600">
                              <span className="text-amber-600 font-bold flex-shrink-0">→</span>
                              <span>{action}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                          <CheckCircle className="h-5 w-5 text-amber-600" />
                          After
                        </h4>
                        <ul className="space-y-3">
                          {disaster.afterDisaster.map((step, i) => (
                            <li key={i} className="flex gap-3 text-sm text-slate-600">
                              <span className="text-amber-600 font-bold flex-shrink-0">✓</span>
                              <span>{step}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <div>
              <h2 className="text-3xl font-bold mb-8">General Preparation Guidelines</h2>
              <div className="space-y-6">
                <Card className="p-6 border-l-4 border-amber-600 hover:border-r-4 hover:border-r-amber-600 transition-all duration-300 hover:shadow-lg bg-stone-50">
                  <div className="flex gap-4">
                    <Shield className="h-8 w-8 text-amber-600 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold mb-2">Review Your Insurance</h3>
                      <p className="text-sm text-slate-600">
                        Ensure your coverage is up-to-date and adequate for your needs. Understand your policy limits
                        and deductibles.
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="p-6 border-l-4 border-amber-600 hover:border-r-4 hover:border-r-amber-600 transition-all duration-300 hover:shadow-lg bg-stone-50">
                  <div className="flex gap-4">
                    <BookOpen className="h-8 w-8 text-amber-600 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold mb-2">Create Inventory</h3>
                      <p className="text-sm text-slate-600">
                        Document your belongings with photos and serial numbers for claims purposes.
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="p-6 border-l-4 border-amber-600 hover:border-r-4 hover:border-r-amber-600 transition-all duration-300 hover:shadow-lg bg-stone-50">
                  <div className="flex gap-4">
                    <CheckCircle className="h-8 w-8 text-amber-600 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold mb-2">Emergency Kit</h3>
                      <p className="text-sm text-slate-600">
                        Prepare a disaster emergency kit with essential supplies and important documents.
                      </p>
                    </div>
                  </div>
                </Card>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-8">Emergency Kit Essentials</h2>
              <div className="space-y-6">
                <Card className="p-6 border-l-4 border-amber-600 hover:border-r-4 hover:border-r-amber-600 transition-all duration-300 hover:shadow-lg bg-stone-50">
                  <h3 className="font-semibold mb-4">First Aid & Health</h3>
                  <ul className="space-y-2 text-sm text-slate-600">
                    <li className="flex gap-2">
                      <span className="text-amber-600">•</span>
                      <span>First aid kit and medications</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-amber-600">•</span>
                      <span>Prescription medications (7-day supply)</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-amber-600">•</span>
                      <span>Medical equipment and supplies</span>
                    </li>
                  </ul>
                </Card>

                <Card className="p-6 border-l-4 border-amber-600 hover:border-r-4 hover:border-r-amber-600 transition-all duration-300 hover:shadow-lg bg-stone-50">
                  <h3 className="font-semibold mb-4">Documents & Valuables</h3>
                  <ul className="space-y-2 text-sm text-slate-600">
                    <li className="flex gap-2">
                      <span className="text-amber-600">•</span>
                      <span>Important documents in waterproof container</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-amber-600">•</span>
                      <span>Cash and credit cards</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-amber-600">•</span>
                      <span>Insurance policy copies</span>
                    </li>
                  </ul>
                </Card>

                <Card className="p-6 border-l-4 border-amber-600 hover:border-r-4 hover:border-r-amber-600 transition-all duration-300 hover:shadow-lg bg-stone-50">
                  <h3 className="font-semibold mb-4">Supplies & Tools</h3>
                  <ul className="space-y-2 text-sm text-slate-600">
                    <li className="flex gap-2">
                      <span className="text-amber-600">•</span>
                      <span>Flashlight with extra batteries</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-amber-600">•</span>
                      <span>Water (1 gallon per person per day)</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-amber-600">•</span>
                      <span>Non-perishable food for 3-7 days</span>
                    </li>
                  </ul>
                </Card>
              </div>
            </div>
          </div>

          <Card className="p-8 bg-gradient-to-r from-slate-900 via-slate-800 to-amber-600 text-white">
  <h3 className="text-xl font-bold mb-4">Emergency Contacts</h3>
  <div className="grid md:grid-cols-3 gap-6 text-sm">
    <div>
      <p className="opacity-75 mb-1">Intrastrata Claims</p>
      <a href="tel:8-817-3031" className="font-bold hover:underline block">
        8-817 3031 - 34 & 45
      </a>
    </div>
    <div>
      <p className="opacity-75 mb-1">NDRRMC (Disaster Response)</p>
      <a href="tel:+63291115061" className="font-bold hover:underline block">
        (+63) 2 911-5061
      </a>
    </div>
    <div>
      <p className="opacity-75 mb-1">Emergency Services</p>
      <a href="tel:911" className="font-bold hover:underline block">
        911
      </a>
    </div>
  </div>
</Card>
        </div>
      </section>
    </main>
  )
}

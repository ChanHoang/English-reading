// More practice tasks for the Career readings: ask / num / note. Format and rules: CONTENT_GUIDE.md section 4b. Every detail comes from the reading itself.
EI.missions(`
# car-01
note: An interviewer says: tell me about yourself. Turn your notes into three sentences.
n: 2019 · 2023 · I · do · apprenticeship · at · Bosch = From 2019 to 2023, I did an apprenticeship at Bosch.
n: I · write · CALYPSO · programs · for · CMM = I write CALYPSO programs for the CMM.
n: I · study · while · I · work = I study while I work.
# car-02
ask: A trainer at the Bosch center
q: How much of the program is practical? | About 75 percent. The rest is theory. | many
q: What do they learn after machining? | Assembly, and also technical drawing and 5S. | does
q: How should I write it on a resume? | Write “expected graduation” and the date. | do
num: 2013 = the year the program started in Vietnam | 75 = the percent of practical work | 25 = the percent of theory | 5S = a way to keep the work place in order | 2026 = the year on the resume for the graduation
# car-03
note: A new programmer asks how to start. Answer from your notes.
n: first · you · study · drawing · and · part = First, you study the drawing and the part.
n: then · you · qualify · stylus · and · set · alignment = Then you qualify the stylus and set the alignment.
n: before · real · run · you · use · simulation = Before the real run, you use the simulation.
# car-04
ask: A design engineer
q: What does “datum A” mean here? | It is the surface where every measurement starts. | is
q: Does this control need a datum? | No. Flatness never needs one. | is
q: How big can the total tolerance be? | 0.3 mm, if the hole is 6.2 mm. | much
num: 6.0 = the smallest hole in millimeters | 0.1 = the position tolerance at MMC | 0.2 = the highest bonus | 0.3 = the highest total tolerance | 90 = the degrees of a perpendicular wall
# car-05
note: Your customer asks what is in the report. Use your notes.
n: Form 1 · show · part number · and · drawing revision = Form 1 shows the part number and the drawing revision.
n: Form 3 · list · every · characteristic · with · result = Form 3 lists every characteristic with its result.
n: every · dimension · drawing · have · balloon number = Every dimension on the drawing has a balloon number.
# car-06
ask: A new technician
q: What do the two Rs mean? | Repeatability and reproducibility. | does
q: Is a result of 25 percent good? | It may be acceptable. It depends on the part. | does
q: Why can’t I use this caliper? | Its steps are too big for such a small tolerance. | don’t
num: 10 = the percent under which a gauge is good | 30 = the percent over which a gauge must be improved | 0.01 = the step of a caliper in millimeters | 0.001 = the step of a fine micrometer in millimeters | 2 = the number of Rs
# car-07
note: A colleague mixes up the limits. Explain with your notes.
n: control limits · come · from · process = Control limits come from the process.
n: tolerance limits · come · from · drawing = Tolerance limits come from the drawing.
n: Cpk · show · if · process · be · centered = Cpk shows if the process is centered.
num: 1918 = the year Shewhart joined the company | 1924 = the year of the short note with a small picture | 1.00 = the Cp when the spread exactly fills the tolerance | 1.33 = the Cp with about 64 bad parts in a million | 1931 = the year of his first famous book
# car-08
ask: An operator at the video machine
q: Which light should I use for this hole? | The light from below. It shows the edge best. | does
q: Why is the edge not clear? | The part is shiny. Change the light first. | does
q: When do we use video, not the CMM? | When the part is small, soft or thin. | does
# car-09
note: The interviewer asks about your work. Answer from your notes.
n: I · do · FAI · for · plastic · parts = I do FAI for plastic parts.
n: before · that · I · work · Bosch · for · two years = Before that, I worked at Bosch for two years.
n: I · learn · new · software · quickly = I learn new software quickly.
num: 1976 = the year Samtec started | 40 = its sites, or a few more | 125 = the countries where it sells its products, or a few more | 2019 = the year the training started | 2 = the years in product measurement at Bosch
# car-10
ask: A customer on the phone
q: Did you measure the same parts again? | Yes, five parts, and item 7 is inside the tolerance. | were
q: Why are our results different? | The difference may come from the alignment. | is
q: How do you build your alignment? | From 12 points on surface A. | are
# car-11
note: You have thirty seconds in an elevator. Use your notes.
n: I · be · metrology engineer · at · plastics · company = I am a metrology engineer at a plastics company.
n: I · run · FAI · for · new · molds = I run FAI for new molds.
n: I · want · build · better · measuring · programs = I want to build better measuring programs.
num: 30 = the seconds of a short pitch | 60 = the seconds of the longest pitch | 75 = the words that you can say in half a minute | 2 = the programs in the practice pitch, CALYPSO and Metus | 1 = the number of pitches that is not enough
# car-12
ask: A new colleague on her first day
q: Where do I get my badge? | At the front desk. Then your supervisor will meet you. | does
q: Who should I ask about the machines? | Ask the lab leader. | do
q: How early should I arrive tomorrow? | About 15 minutes before the start. | do
# car-13
note: The call is over. Write three lines for the minutes.
n: supplier · will · send · balloon drawing · by · Friday = The supplier will send the balloon drawing by Friday.
n: T1 · trial · be · planned · for · next month = The T1 trial is planned for next month.
n: main · deliverable · be · FAI report = The main deliverable is the FAI report.
# car-14
note: You introduce yourself by email. Use your notes.
n: I · be · new · metrology · contact · for · this · part = I am the new metrology contact for this part.
n: I · will · send · FAI report · after · T1 = I will send the FAI report after T1.
n: please · contact · me · if · you · have · questions = Please contact me if you have any questions.
# car-15
ask: Your manager in the meeting
q: Is T1 ready for approval? | No. Cavity 2 has three dimensions out of tolerance. | does
q: How many dimensions passed? | 117 of 120. | much
q: What will you do before T2? | The tooling team will rework the mold. | are
num: 5 = the samples from each cavity | 4 = the cavities | 120 = all the dimensions | 117 = the dimensions that passed | 3 = the dimensions that failed
# car-16
note: You train an operator. Turn your notes into clear rules.
n: check · zero · before · every · measurement = Check zero before every measurement.
n: not press · soft · plastic · parts = Do not press soft plastic parts.
n: pin gauge · give · decision · not · number = A pin gauge gives a decision, not a number.
# car-17
ask: A tooling engineer
q: What do they mean by T0? | A first test at the mold maker. Ask them to be sure. | does
q: Where is the flash? | At the parting line, where the two halves meet. | are
q: When will you send new samples? | After T2, made with the right material. | do
num: T0 = a test at the mold maker | T1 = the first samples for the customer | T2 = the next trial, after the mold is changed | flash = thin extra plastic at the parting line | short shot = a part that is not completely filled
# car-18
note: A buyer asks about PPAP. Use your notes.
n: PPAP · prove · that · process · can · make · good · parts = PPAP proves that the process can make good parts.
n: Level 3 · be · normal · submission · level = Level 3 is the normal submission level.
n: customer · approve · or · reject · it = The customer approves or rejects it.
num: 1993 = the year of the first manual | 18 = the elements of a full package | 3 = the normal level | 5 = the level where the data stays at the supplier | PSW = the summary form
# car-19
ask: A technician in the lab
q: Why must the room be 20 degrees? | Every size on the drawing is true at 20 °C. | does
q: How much does steel grow? | About 0.001 mm for each degree, on 100 mm. | many
q: When can I measure this part? | When it has the same temperature as the room. | am
num: 20 = the reference temperature in Celsius | 68 = the same temperature in Fahrenheit | 1931 = the year the rule started | 0 = the old reference temperature for the meter | 0.001 = the growth of 100 mm of steel for one degree
# car-20
note: You start an 8D report. Use your notes.
n: team · contain · problem · first = The team contains the problem first.
n: we · ask · “why” · five · times = We ask “why” five times.
n: new · step · prevent · same · mistake = The new step prevents the same mistake.
num: 8 = the disciplines of the method | 1987 = the year Ford published its manual | 5 = the times that you ask “why” | D0 = the step for making a plan | Ford = the company that created 8D
`);

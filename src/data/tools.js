// The bench: one entry per tool. The parent only tracks which id is active.
import OeeTool from '../components/tools/OeeTool.jsx';
import MakeBuyTool from '../components/tools/MakeBuyTool.jsx';
import BreakEvenTool from '../components/tools/BreakEvenTool.jsx';
import PartDevTool from '../components/tools/PartDevTool.jsx';
import BrakeBiasTool from '../components/tools/BrakeBiasTool.jsx';
import KartTool from '../components/tools/KartTool.jsx';
import AttrackTool from '../components/tools/AttrackTool.jsx';

export const TOOLS = [
  { id: 'oee', code: 'T-01', name: 'OEE calculator', area: 'Manufacturing', source: 'Hero MotoCorp internship', blurb: 'Availability × performance × quality for one machining shift. Move a slider and see which loss is costing you most.', Component: OeeTool },
  { id: 'mvb', code: 'T-02', name: 'Make-vs-buy matrix', area: 'Sourcing', source: 'Hero MotoCorp internship', blurb: 'The weighted scoring behind a make-or-buy call. Change what the plant cares about and watch the decision flip.', Component: MakeBuyTool },
  { id: 'be', code: 'T-03', name: 'Capacity break-even', area: 'Sourcing', source: 'Hero MotoCorp internship', blurb: 'In-house tooling costs money up front; outsourcing costs more per part. Find the volume where the lines cross.', Component: BreakEvenTool },
  { id: 'pd', code: 'T-04', name: 'Part development flow', area: 'Quality', source: 'Hero MotoCorp internship', blurb: 'The four documents a new part goes through before a supplier is allowed to ship it.', Component: PartDevTool },
  { id: 'bb', code: 'T-05', name: 'Brake bias calculator', area: 'Vehicle dynamics', source: 'SAE go-kart, brakes team', blurb: 'How much of the braking the front axle should take, from weight split, deceleration and tyre grip.', Component: BrakeBiasTool },
  { id: 'kart', code: 'T-06', name: 'Go-kart walkthrough', area: 'Vehicle', source: 'SAE go-kart', blurb: 'Tap a numbered hotspot to see what each subsystem does.', Component: KartTool },
  { id: 'att', code: 'T-07', name: 'Attrack demo', area: 'Software', source: 'Attrack web app', blurb: 'Two students, both scored 62. Attrack shows they need opposite advice.', Component: AttrackTool },
];

export const toolById = (id) => TOOLS.find((t) => t.id === id) || TOOLS[0];

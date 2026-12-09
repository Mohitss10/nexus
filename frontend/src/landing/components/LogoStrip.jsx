
import {
  Activity,
  Command,
  Database,
  GitBranch,
  LayoutGrid,
  MessageCircle,
  PenTool,
  Triangle,
} from 'lucide-react';

const PARTNER_LOGOS = [
  { name: 'Supabase', Icon: Database },
  { name: 'Linear', Icon: GitBranch },
  { name: 'Vercel', Icon: Triangle },
  { name: 'Raycast', Icon: Command },
  { name: 'Retool', Icon: LayoutGrid },
  { name: 'Loom', Icon: MessageCircle },
  { name: 'Ramp', Icon: Activity },
  { name: 'Figma', Icon: PenTool },
];

export const LogoStrip = () => {
  return (
    <section className="w-full bg-surface-container-lowest py-12 border-y border-outline-variant/20">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col items-center">
        <p className="text-xs tracking-widest uppercase text-tertiary font-semibold mb-8 text-center">
          Trusted by hyper-growth product organizations worldwide
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-8 items-center justify-items-center w-full">
          {PARTNER_LOGOS.map(({ name, Icon }) => (
            <div
              key={name}
              className="flex items-center gap-2 text-on-surface-variant/70 hover:text-on-surface transition-colors duration-150"
            >
              <Icon className="w-4 h-4 text-primary shrink-0" />

              <span className="font-display text-sm font-semibold tracking-tight">
                {name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LogoStrip;

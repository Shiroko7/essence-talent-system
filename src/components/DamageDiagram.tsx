import { Flame, Snowflake } from 'lucide-react';
import { CLEAR_STACKS } from '../data/damageConditions';

const turns = [
  { event: 'Your turn starts', fire: '2d6 fire', cold: 'No damage' },
  { event: 'An enemy hits you', fire: 'No extra damage', cold: '+2d6 cold', spent: true, trigger: true },
  { event: 'Your next turn starts', fire: '2d6 fire again', cold: 'No stacks left', spent: true },
];

export default function DamageDiagram() {
  return (
    <figure className="space-y-3 text-sm text-parchment">
      <figcaption className="text-ivory">You start with 2 stacks of each condition. Both end-of-turn saves fail.</figcaption>
      <div className="overflow-hidden rounded-lg border border-gold-subtle">
        <table className="w-full table-fixed text-center text-xs sm:text-sm">
          <thead>
            <tr>
              <th scope="col" className="p-2 sm:p-3 text-left font-normal text-mist">Combat</th>
              <th scope="col" className="p-2 sm:p-3 bg-orange-400/10 text-orange-300">
                <span className="inline-flex flex-wrap justify-center items-center gap-1 font-display">
                  <Flame size={16} aria-hidden="true" /> Burning
                </span>
              </th>
              <th scope="col" className="p-2 sm:p-3 bg-sky-400/10 text-sky-300">
                <span className="inline-flex flex-wrap justify-center items-center gap-1 font-display">
                  <Snowflake size={16} aria-hidden="true" /> Frostbite
                </span>
              </th>
            </tr>
          </thead>
          <tbody>
            {turns.map(({event, fire, cold, spent, trigger}) => (
              <tr key={event} className="border-t border-gold-subtle">
                <th scope="row" className="p-2 sm:p-3 text-left font-normal">{event}</th>
                <td className="p-2 sm:p-3 bg-orange-400/5">
                  <span className="flex justify-center text-orange-300 mb-1" aria-hidden="true">
                    <Flame size={15} /><Flame size={15} />
                  </span>
                  {fire}
                </td>
                <td className="p-2 sm:p-3 bg-sky-400/5">
                  {!spent && (
                    <span className="flex justify-center text-sky-300 mb-1" aria-hidden="true">
                      <Snowflake size={15} /><Snowflake size={15} />
                    </span>
                  )}
                  {cold}
                  {trigger && <span className="block text-sky-300">Both stacks spent</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>At the end of your turn, a successful <strong className="text-orange-300">DEX save</strong> removes 1 Burning and a successful <strong className="text-sky-300">CON save</strong> removes 1 Frostbite. {CLEAR_STACKS}</p>
    </figure>
  );
}

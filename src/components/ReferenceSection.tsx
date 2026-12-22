import { useState } from 'react';
import { COMPANY_TYPE_LIST } from '../data/companyTypes';
import { NOTABLE_NIC_SHIFTS } from '../data/nicDivisions';
import { STATE_CODE_LIST } from '../data/stateCodes';

type RefTab = 'states' | 'types' | 'nic';

export function ReferenceSection() {
  const [tab, setTab] = useState<RefTab>('states');
  const [stateFilter, setStateFilter] = useState('');

  const filteredStates = STATE_CODE_LIST.filter(
    (s) =>
      s.code.toLowerCase().includes(stateFilter.toLowerCase()) ||
      s.state.toLowerCase().includes(stateFilter.toLowerCase()) ||
      s.roc.toLowerCase().includes(stateFilter.toLowerCase())
  );

  return (
    <section id="reference" aria-label="MCA format reference" className="glass-card scroll-mt-24 space-y-5 rounded-3xl p-4 sm:p-6 lg:p-8">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 className="heading-5 text-white">MCA format guide and code tables</h2>
          <p className="body-6 mt-1 text-[var(--lavender-200)]">
            Includes the February 2026 Maharashtra RoC split codes (MR, PN, ME), legacy state aliases, and NIC 2004 to 2008 shifts.
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap gap-1 rounded-xl border border-[rgba(232,216,250,0.22)] bg-[rgba(18,9,38,0.48)] p-1 sm:flex-nowrap">
          {(
            [
              { id: 'states', label: 'State and RoC codes' },
              { id: 'types', label: 'Company types' },
              { id: 'nic', label: 'NIC 2004 vs 2008' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`cursor-pointer whitespace-nowrap rounded-lg px-3 py-1.5 button-xsm transition-colors duration-300 ${
                tab === item.id
                  ? 'bg-white text-[var(--text-primary)] shadow-xs'
                  : 'text-[var(--lavender-200)] hover:bg-white/10 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="glass-data-surface rounded-2xl p-4 sm:p-6">
        {tab === 'states' && (
          <div className="space-y-4">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="caption-2 text-[var(--text-muted)]">
                Showing {filteredStates.length} of {STATE_CODE_LIST.length} MCA state, UT, and RoC codes.
              </p>
              <input
                type="search"
                value={stateFilter}
                onChange={(e) => setStateFilter(e.target.value)}
                placeholder="Search state, code, or RoC"
                className="w-full rounded-lg border border-[var(--border-input)] bg-[var(--surface-1)] px-3 py-1.5 body-6 text-[var(--text-primary)] sm:max-w-[260px]"
              />
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {filteredStates.map((item) => (
                <div
                  key={item.code}
                  className="flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface-1)] p-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="font-mono-code text-sm font-semibold text-[var(--text-primary)]">
                        {item.code}
                      </span>
                      <p className="body-5 text-[var(--text-primary)]">{item.state}</p>
                    </div>
                    <span
                      className={`rounded-full border px-2 py-0.5 caption-5 font-medium ${
                        item.status === 'legacy'
                          ? 'border-[var(--rust-border)] bg-[var(--rust-tint)] text-[var(--rust-600)]'
                          : item.status === 'roc_split'
                            ? 'border-[var(--lavender-300)] bg-[var(--lavender-100)] text-[var(--brand-hover)]'
                            : 'border-[var(--border)] bg-white text-[var(--text-muted)]'
                      }`}
                    >
                      {item.status === 'legacy'
                        ? `Legacy → ${item.replacedBy ?? ''}`
                        : item.status === 'roc_split'
                          ? 'RoC split'
                          : 'Current'}
                    </span>
                  </div>
                  <p className="caption-5 mt-1 text-[var(--text-muted)]">{item.roc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'types' && (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {COMPANY_TYPE_LIST.map((t) => (
              <div key={t.code} className="rounded-xl border border-[var(--border)] bg-[var(--surface-1)] p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-code text-sm font-semibold text-[var(--brand-hover)]">
                    {t.code}
                  </span>
                  <span className="rounded-full border border-[var(--border)] bg-white px-2 py-0.5 caption-5 text-[var(--text-muted)]">
                    {t.category}
                  </span>
                </div>
                <p className="body-4 mt-1 text-[var(--text-primary)]">{t.fullName}</p>
                <p className="caption-5 mt-1 text-[var(--text-secondary)]">{t.description}</p>
              </div>
            ))}
          </div>
        )}

        {tab === 'nic' && (
          <div className="space-y-3">
            <p className="body-6 text-[var(--text-secondary)]">
              MCA preserves the NIC code active at incorporation. These divisions shifted dramatically between NIC 2004 and NIC 2008, so our parser picks the edition using the company incorporation year.
            </p>
            <div className="overflow-x-auto rounded-xl border border-[var(--border)]">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-[var(--border)] bg-[var(--surface-2)] caption-3 text-[var(--text-muted)]">
                    <th className="px-4 py-3">Division</th>
                    <th className="px-4 py-3">NIC 2004 (older CINs)</th>
                    <th className="px-4 py-3">NIC 2008 (newer CINs)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)]">
                  {NOTABLE_NIC_SHIFTS.map((row) => (
                    <tr key={row.division}>
                      <td className="px-4 py-3 font-mono-code body-5 text-[var(--brand-hover)]">
                        {row.division}
                      </td>
                      <td className="px-4 py-3 body-6 text-[var(--text-secondary)]">{row.nic2004}</td>
                      <td className="px-4 py-3 body-6 text-[var(--text-primary)]">{row.nic2008}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

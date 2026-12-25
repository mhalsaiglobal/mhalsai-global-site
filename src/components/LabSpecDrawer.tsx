import { TYPICAL_PARAMETERS } from '../utils/exportLogic';

export function LabSpecDrawer({ isOpen }: { isOpen: boolean }) {
  return (
    <div
      className={`spec-drawer-collapse${isOpen ? ' is-open' : ''}`}
      id="fullSpecDrawer"
      aria-hidden={!isOpen}
    >
      <div className="spec-drawer-inner-wrap">
        <div className="spec-drawer">
          <div className="spec-drawer-inner">
            <div className="drawer-header">
              <h3>Typical Specifications (Indicative Only)</h3>
            </div>

            <table className="spec-table">
              <tbody>
                {TYPICAL_PARAMETERS.map((row) => (
                  <tr key={row.label}>
                    <th scope="row">{row.label}</th>
                    <td className="tabular">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="spec-callout">
              <p>Final specifications, packaging, and required documentation are confirmed per order.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

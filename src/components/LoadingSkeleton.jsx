export default function LoadingSkeleton({ rows = 5 }) {
  return <div className="table-wrap"><table className="product-table"><thead><tr>
    <th>PRODUCT</th><th>DESCRIPTION</th><th>PRICE</th><th>PRODUCT ID</th><th>ACTIONS</th>
  </tr></thead><tbody>{Array.from({ length: rows }).map((_, i) => <tr key={i}>
    <td><div className="skeleton-product"><div className="skeleton skeleton-image" /><div><div className="skeleton skeleton-line wide" /><div className="skeleton skeleton-line short" /></div></div></td>
    <td><div className="skeleton skeleton-line wide" /></td><td><div className="skeleton skeleton-line short" /></td><td><div className="skeleton skeleton-line short" /></td><td><div className="skeleton skeleton-line short" /></td>
  </tr>)}</tbody></table></div>;
}
